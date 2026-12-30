package com.cameraai.tv

import android.app.Activity
import android.app.PendingIntent
import android.app.PictureInPictureParams
import android.app.RemoteAction
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.content.pm.PackageManager
import android.content.res.Configuration
import android.graphics.Bitmap
import android.graphics.Color
import android.graphics.drawable.Icon
import android.net.ConnectivityManager
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.provider.Settings
import android.text.InputType
import android.util.Rational
import android.util.TypedValue
import android.view.Gravity
import android.view.KeyEvent
import android.view.View
import android.view.ViewGroup
import android.view.WindowManager
import android.view.inputmethod.EditorInfo
import android.webkit.CookieManager
import android.webkit.JavascriptInterface
import android.webkit.WebChromeClient
import android.webkit.WebResourceError
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.Button
import android.widget.EditText
import android.widget.FrameLayout
import android.widget.LinearLayout
import android.widget.RadioButton
import android.widget.RadioGroup
import android.widget.ScrollView
import android.widget.TextView
import android.widget.Toast
import androidx.media3.common.C
import androidx.media3.common.MediaItem
import androidx.media3.common.PlaybackException
import androidx.media3.common.Player
import androidx.media3.datasource.DefaultHttpDataSource
import androidx.media3.exoplayer.ExoPlayer
import androidx.media3.exoplayer.hls.HlsMediaSource
import androidx.media3.ui.AspectRatioFrameLayout
import androidx.media3.ui.PlayerView
import org.json.JSONArray
import org.json.JSONObject
import java.net.HttpURLConnection
import java.net.Inet4Address
import java.net.URL
import java.net.URLEncoder
import java.util.concurrent.CountDownLatch
import java.util.concurrent.Executors
import java.util.concurrent.TimeUnit
import java.util.concurrent.atomic.AtomicReference
import kotlin.concurrent.thread

/**
 * App Camera AI cho Android TV.
 * - Màn hình chính là giao diện web của máy chủ (chế độ app: chỉ Xem / Xem lại, Cảnh báo, Biển số), chạy trong WebView.
 * - Thu nhỏ góc màn hình (picture in picture): trang web báo camera đang xem qua cầu nối CameraApp; bấm Home hoặc nút
 *   "Thu nhỏ" thì app vào PiP và phát camera đó bằng ExoPlayer (luồng HLS của máy chủ), WebView tạm dừng.
 * - Kết nối thẳng IP trong mạng nhà, tự tìm máy chủ lần đầu, đổi được ở nút Cài đặt.
 */
class MainActivity : Activity() {
    private val ui = Handler(Looper.getMainLooper())
    private lateinit var root: FrameLayout
    private lateinit var web: WebView
    private lateinit var playerView: PlayerView
    private lateinit var pipLabel: TextView
    private lateinit var errorBox: LinearLayout
    private lateinit var errorText: TextView
    private var customView: View? = null
    private var customCallback: WebChromeClient.CustomViewCallback? = null

    private var server: String? = null
    private var currentCam: String? = null      // camera trang web đang xem (null: trang không có camera)
    private var pipCam: String? = null          // camera đang phát trong ô nhỏ
    private var pipPlayer: CamPlayer? = null
    private var settingsRefresh: (() -> Unit)? = null
    private var stopped = false
    private var loginSeen = false
    private var lastBack = 0L

    private val prefs by lazy { getSharedPreferences("app", MODE_PRIVATE) }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        buildViews()
        registerPipReceiver()
        server = prefs.getString("server", null)
        if (server != null) load() else firstRun()
        AlertService.sync(this)           // báo cảnh báo lên TV: chạy nền, cả khi app đóng
    }

    // ---------------- giao diện ----------------

    private fun dp(v: Int) = TypedValue.applyDimension(TypedValue.COMPLEX_UNIT_DIP, v.toFloat(), resources.displayMetrics).toInt()

    /** Remote TV: viền xanh ngọc quanh nút / lựa chọn đang đứng (giao diện mặc định gần như không thấy). */
    private fun focusRing(v: View) {
        if (v is ViewGroup && v !is RadioGroup && !v.isFocusable) { for (i in 0 until v.childCount) focusRing(v.getChildAt(i)); return }
        if (v is ViewGroup) for (i in 0 until v.childCount) focusRing(v.getChildAt(i))
        if (!v.isFocusable || v is android.widget.ScrollView || v is EditText || Build.VERSION.SDK_INT < 23) return
        v.foreground = android.graphics.drawable.StateListDrawable().apply {
            addState(intArrayOf(android.R.attr.state_focused), android.graphics.drawable.GradientDrawable().apply {
                setStroke(dp(3), if (v.tag == Ui.PRIMARY) Color.WHITE else Ui.FOCUS)
                setColor(0x222DD4BF)
                cornerRadius = dp(10).toFloat()
            })
        }
    }

    private fun buildViews() {
        root = FrameLayout(this).apply { setBackgroundColor(Color.BLACK) }
        web = WebView(this)
        root.addView(web, FrameLayout.LayoutParams(-1, -1))

        playerView = PlayerView(this).apply {
            useController = false
            resizeMode = AspectRatioFrameLayout.RESIZE_MODE_FIT
            setShutterBackgroundColor(Color.BLACK)
            keepScreenOn = true
            visibility = View.GONE
        }
        root.addView(playerView, FrameLayout.LayoutParams(-1, -1))
        pipLabel = TextView(this).apply {
            setTextColor(Color.WHITE)
            setTextSize(TypedValue.COMPLEX_UNIT_SP, 12f)
            background = Ui.box(this@MainActivity, Ui.SCRIM, 99)
            setPadding(dp(8), dp(3), dp(8), dp(3))
            visibility = View.GONE
        }
        root.addView(pipLabel, FrameLayout.LayoutParams(-2, -2, Gravity.TOP or Gravity.START).apply { setMargins(dp(4), dp(4), 0, 0) })

        errorText = TextView(this).apply {
            setTextColor(Color.WHITE)
            setTextSize(TypedValue.COMPLEX_UNIT_SP, 20f)
            gravity = Gravity.CENTER
        }
        errorBox = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.CENTER
            setBackgroundColor(Ui.BG)
            visibility = View.GONE
            addView(errorText, LinearLayout.LayoutParams(-2, -2).apply { bottomMargin = dp(24) })
            val row = LinearLayout(this@MainActivity).apply { gravity = Gravity.CENTER }
            row.addView(Ui.button(Button(this@MainActivity), primary = true).apply { text = "Thử lại"; setOnClickListener { load() } })
            row.addView(Ui.button(Button(this@MainActivity)).apply { text = "Đổi máy chủ"; setOnClickListener { showSettings() } },
                LinearLayout.LayoutParams(-2, -2).apply { marginStart = dp(12) })
            focusRing(row)
            addView(row)
        }
        root.addView(errorBox, FrameLayout.LayoutParams(-1, -1))
        setContentView(root)
        setupWeb()
    }

    private fun setupWeb() {
        CookieManager.getInstance().setAcceptCookie(true)
        web.setBackgroundColor(Ui.BG)
        web.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            mediaPlaybackRequiresUserGesture = false   // trang Xem tự phát camera
            cacheMode = WebSettings.LOAD_DEFAULT
            userAgentString = "$userAgentString CameraAITV/1.0"
        }
        web.addJavascriptInterface(Bridge(), "CameraApp")
        web.webViewClient = object : WebViewClient() {
            override fun shouldOverrideUrlLoading(view: WebView, req: WebResourceRequest): Boolean {
                val base = server ?: return true
                // chỉ mở trang của máy chủ trong app (cầu nối CameraApp không để lộ cho trang khác)
                return !req.url.toString().startsWith(base)
            }

            override fun onReceivedError(view: WebView, req: WebResourceRequest, err: WebResourceError) {
                if (req.isForMainFrame) showError("Không kết nối được máy chủ\n$server\n\n(${err.description})")
            }

            override fun onReceivedHttpError(view: WebView, req: WebResourceRequest, resp: WebResourceResponse) {
                if (req.isForMainFrame && resp.statusCode >= 500) showError("Máy chủ báo lỗi ${resp.statusCode}\n$server")
            }

            override fun onPageFinished(view: WebView, url: String) {
                CookieManager.getInstance().flush()   // ghi phiên đăng nhập xuống bộ nhớ ngay (app bị tắt đột ngột vẫn còn)
                // sau khi đăng nhập: bỏ trang đăng nhập khỏi lịch sử để nút Quay lại không về đó
                if (url.contains("/login")) loginSeen = true
                else if (loginSeen) { loginSeen = false; view.clearHistory() }
            }
        }
        web.webChromeClient = object : WebChromeClient() {
            // video trên trang không có ảnh xem trước: đừng hiện biểu tượng ▶ xám mặc định của WebView
            override fun getDefaultVideoPoster(): Bitmap = Bitmap.createBitmap(1, 1, Bitmap.Config.ARGB_8888)

            override fun onShowCustomView(view: View, callback: CustomViewCallback) {
                hideCustomView()
                customView = view
                customCallback = callback
                root.addView(view, FrameLayout.LayoutParams(-1, -1))
            }

            override fun onHideCustomView() = hideCustomView()
        }
    }

    private fun hideCustomView() {
        customView?.let { root.removeView(it) }
        customView = null
        customCallback?.onCustomViewHidden()
        customCallback = null
    }

    private fun load() {
        val base = server ?: return showSettings(first = true)
        errorBox.visibility = View.GONE
        web.visibility = View.VISIBLE
        web.loadUrl("$base/")
        web.requestFocus()
    }

    private fun showError(msg: String) {
        errorText.text = msg
        errorBox.visibility = View.VISIBLE
        errorBox.getChildAt(1)?.let { (it as ViewGroup).getChildAt(0).requestFocus() }
    }

    private fun toast(msg: String) = Toast.makeText(this, msg, Toast.LENGTH_LONG).show()

    // ---------------- máy chủ: tự tìm trong mạng nhà, nhập tay ----------------

    private fun normalize(s: String): String? {
        var u = s.trim().trimEnd('/')
        if (u.isEmpty()) return null
        if (!u.startsWith("http://") && !u.startsWith("https://")) u = "http://$u"
        return u
    }

    private fun firstRun() {
        showError("Đang tìm máy chủ Camera AI trong mạng nhà…")
        (errorBox.getChildAt(1) as ViewGroup).visibility = View.INVISIBLE
        discover { found ->
            (errorBox.getChildAt(1) as ViewGroup).visibility = View.VISIBLE
            if (found != null) {
                saveServer(found)
                toast("Đã tìm thấy máy chủ $found")
                load()
            } else showSettings(first = true)
        }
    }

    private fun saveServer(u: String) {
        server = u
        prefs.edit().putString("server", u).commit()
        AlertService.sync(this)
    }

    /** Trang /login của máy chủ có chữ "Camera AI": đúng là máy chủ của mình. */
    private fun isServer(base: String, timeout: Int = 700): Boolean = try {
        val c = URL("$base/login").openConnection() as HttpURLConnection
        c.connectTimeout = timeout
        c.readTimeout = 2000
        try {
            c.responseCode == 200 && c.inputStream.bufferedReader().use { r ->
                val buf = CharArray(8192)
                val n = r.read(buf)
                n > 0 && String(buf, 0, n).contains("Camera AI")
            }
        } finally { c.disconnect() }
    } catch (e: Exception) { false }

    /** Dò cả dải IP của mạng nhà (x.x.x.1–254) ở cổng 8080 và 80. */
    private fun discover(done: (String?) -> Unit) = thread {
        val prefix = try {
            val cm = getSystemService(ConnectivityManager::class.java)
            cm.getLinkProperties(cm.activeNetwork)?.linkAddresses?.map { it.address }
                ?.filterIsInstance<Inet4Address>()?.firstOrNull { it.isSiteLocalAddress }
                ?.hostAddress?.substringBeforeLast('.')
        } catch (e: Exception) { null }
        var found: String? = null
        if (prefix != null) {
            val urls = (1..254).flatMap { i -> listOf("http://$prefix.$i:8080", "http://$prefix.$i") }
            val result = AtomicReference<String?>()
            val pool = Executors.newFixedThreadPool(64)
            val latch = CountDownLatch(urls.size)
            for (u in urls) pool.execute {
                try { if (result.get() == null && isServer(u)) result.compareAndSet(null, u) } finally { latch.countDown() }
            }
            latch.await(20, TimeUnit.SECONDS)
            pool.shutdownNow()
            found = result.get()
        }
        ui.post { done(found) }
    }

    private fun showSettings(first: Boolean = false) {
        val pad = dp(24)
        val input = EditText(this).apply {
            setText(server?.removePrefix("http://") ?: "")
            hint = "Ví dụ 192.168.1.100:8080"
            inputType = InputType.TYPE_CLASS_TEXT or InputType.TYPE_TEXT_VARIATION_URI
            isSingleLine = true
            imeOptions = EditorInfo.IME_ACTION_DONE
            setTextColor(Ui.TEXT)
            setHintTextColor(Ui.MUTED)
            setPadding(dp(14), dp(11), dp(14), dp(11))
            background = android.graphics.drawable.StateListDrawable().apply {
                addState(intArrayOf(android.R.attr.state_focused), Ui.box(this@MainActivity, Ui.SURFACE_2, 10).apply { setStroke(dp(3), Ui.FOCUS) })
                addState(intArrayOf(), Ui.box(this@MainActivity, Ui.SURFACE_2, 10))
            }
        }
        val status = TextView(this).apply { setPadding(0, dp(6), 0, 0) }
        fun heading(t: String) = TextView(this).apply {
            text = t
            setTextSize(TypedValue.COMPLEX_UNIT_SP, 17f)
            setTextColor(Ui.TEXT)
            typeface = android.graphics.Typeface.DEFAULT_BOLD
            setPadding(0, dp(20), 0, dp(4))
        }
        fun choices(items: List<Pair<String, String>>, key: String, def: String, changed: () -> Unit = {}) = RadioGroup(this).apply {
            orientation = RadioGroup.HORIZONTAL
            val cur = prefs.getString(key, def)
            items.forEachIndexed { i, (v, label) ->
                addView(RadioButton(this@MainActivity).apply {
                    id = View.generateViewId()
                    text = label
                    setTextColor(Ui.TEXT)
                    tag = v
                    isChecked = v == cur
                    setPadding(dp(4), 0, dp(16), 0)
                })
            }
            setOnCheckedChangeListener { g, id -> prefs.edit().putString(key, g.findViewById<View>(id).tag as String).commit(); changed() }
        }
        val overlayNote = TextView(this)
        val overlayBtn = Ui.button(Button(this)).apply { text = "Cấp quyền \"Hiển thị trên ứng dụng khác\"" }
        fun refreshOverlay() {
            val ok = OverlayService.canShow(this)
            overlayNote.text = if (ok) "Đã có quyền hiển thị trên ứng dụng khác: ô nhỏ hiện đúng góc và cỡ đã chọn. Mở lại app để tắt ô nhỏ."
            else "Chưa có quyền \"Hiển thị trên ứng dụng khác\": ô camera nhỏ dùng ô của hệ thống (luôn ở góc trên bên phải), cảnh báo chỉ hiện thành dòng chữ, không có ảnh. Cấp quyền để có đủ."
            overlayBtn.visibility = if (ok) View.GONE else View.VISIBLE
        }
        overlayBtn.setOnClickListener {
            val tries = listOf(
                Intent(Settings.ACTION_MANAGE_OVERLAY_PERMISSION, Uri.parse("package:$packageName")),
                Intent(Settings.ACTION_MANAGE_OVERLAY_PERMISSION),
            )
            if (tries.none { i -> try { startActivity(i); true } catch (e: Exception) { false } })
                overlayNote.text = "TV không mở được màn cấp quyền. Vào Cài đặt → Ứng dụng → Quyền truy cập đặc biệt → Hiển thị trên ứng dụng khác → Camera AI."
        }
        refreshOverlay()
        val box = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(pad, dp(4), pad, dp(8))
            addView(heading("Máy chủ"))
            addView(TextView(this@MainActivity).apply { text = "Địa chỉ IP và cổng của máy chủ trong mạng nhà. Bấm \"Tìm tự động\" để app tự dò." })
            addView(input, LinearLayout.LayoutParams(-1, -2).apply { topMargin = dp(8) })
            addView(status)
            if (!first) {
                addView(heading("Ô camera nhỏ (chọn một camera, bấm OK lần nữa)"))
                addView(TextView(this@MainActivity).apply { text = "Góc màn hình" })
                addView(choices(listOf("tr" to "Trên phải", "tl" to "Trên trái", "br" to "Dưới phải", "bl" to "Dưới trái"), "corner", "tr"))
                addView(TextView(this@MainActivity).apply { text = "Cỡ ô"; setPadding(0, dp(8), 0, 0) })
                addView(choices(listOf("s" to "Nhỏ", "m" to "Vừa", "l" to "Lớn"), "size", "m"))
                addView(heading("Báo cảnh báo lên TV"))
                addView(TextView(this@MainActivity).apply {
                    text = "Có cảnh báo (đúng những cảnh báo gửi Telegram) thì góc TV hiện ô báo kèm ảnh khoảng 10 giây, " +
                        "cả khi đang xem app khác. Bấm OK lúc ô đang hiện để xem trực tiếp camera đó."
                })
                addView(choices(listOf("1" to "Bật", "0" to "Tắt"), "alerts", "1") { AlertService.sync(this@MainActivity) })
                addView(TextView(this@MainActivity).apply { text = "Góc hiện ô báo"; setPadding(0, dp(8), 0, 0) })
                addView(choices(listOf("tr" to "Trên phải", "tl" to "Trên trái", "br" to "Dưới phải", "bl" to "Dưới trái"), "alert_corner", "tr"))
                addView(TextView(this@MainActivity).apply { text = "Cỡ ô báo"; setPadding(0, dp(8), 0, 0) })
                addView(choices(listOf("s" to "Nhỏ", "m" to "Vừa", "l" to "Lớn"), "alert_size", "m"))
                addView(Ui.button(Button(this@MainActivity)).apply {
                    text = "Thử ô báo (cảnh báo gần nhất)"
                    setOnClickListener {
                        if (!AlertService.enabled(this@MainActivity)) toast("Hãy chọn Bật trước")
                        else AlertService.sync(this@MainActivity, test = true)
                    }
                }, LinearLayout.LayoutParams(-2, -2).apply { topMargin = dp(10) })
                addView(overlayNote.apply { setPadding(0, dp(8), 0, 0) })
                addView(overlayBtn, LinearLayout.LayoutParams(-2, -2).apply { topMargin = dp(10) })
            }
        }
        // Dialog tự dựng (không dùng nút của AlertDialog): trên TV 1080p nội dung dài làm AlertDialog ép mất hàng nút.
        // Phần cài đặt cuộn ở giữa, hàng nút luôn nằm dưới cùng, cả khung không cao quá 90% màn hình.
        val dlg = android.app.Dialog(this, android.R.style.Theme_Material_Dialog_NoActionBar)
        val maxScroll = (resources.displayMetrics.heightPixels * 0.9).toInt() - dp(150)
        val scroll = object : ScrollView(this) {
            override fun onMeasure(w: Int, h: Int) =
                super.onMeasure(w, View.MeasureSpec.makeMeasureSpec(maxScroll, View.MeasureSpec.AT_MOST))
        }.apply { addView(box); isFocusable = false }
        val saveBtn = Ui.button(Button(this), primary = true).apply { text = "Lưu" }
        val findBtn = Ui.button(Button(this)).apply { text = "Tìm tự động" }
        val closeBtn = Ui.button(Button(this)).apply { text = if (first && server == null) "Thoát" else "Đóng" }
        val buttons = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.END
            setPadding(pad, dp(12), pad, dp(16))
            addView(findBtn)
            addView(View(this@MainActivity), LinearLayout.LayoutParams(0, 1, 1f))
            addView(closeBtn)
            addView(saveBtn, LinearLayout.LayoutParams(-2, -2).apply { marginStart = dp(8) })
        }
        dlg.setContentView(LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            addView(TextView(this@MainActivity).apply {
                text = "Cài đặt"
                setTextSize(TypedValue.COMPLEX_UNIT_SP, 22f)
                setTextColor(Ui.TEXT)
                typeface = android.graphics.Typeface.DEFAULT_BOLD
                setPadding(pad, dp(20), pad, dp(4))
            })
            addView(scroll, LinearLayout.LayoutParams(-1, -2))
            addView(buttons, LinearLayout.LayoutParams(-1, -2))
        })
        dlg.window?.setBackgroundDrawable(Ui.box(this, Ui.SURFACE, 16, Ui.BORDER))
        dlg.window?.setLayout(minOf((resources.displayMetrics.widthPixels * 0.92).toInt(), dp(640)), -2)
        dlg.setCancelable(!(first && server == null))
        var force: String? = null
        saveBtn.setOnClickListener {
            val u = normalize(input.text.toString()) ?: run { status.text = "Hãy nhập địa chỉ IP"; return@setOnClickListener }
            if (u == server && !first) { dlg.dismiss(); return@setOnClickListener }   // chỉ đổi góc / cỡ ô nhỏ
            if (force == u) { saveServer(u); dlg.dismiss(); load(); return@setOnClickListener }
            status.text = "Đang kiểm tra $u…"
            thread {
                val ok = isServer(u, 3000)
                ui.post {
                    if (ok) { saveServer(u); dlg.dismiss(); load() }
                    else { force = u; status.text = "Không thấy máy chủ Camera AI ở $u.\nBấm Lưu lần nữa để vẫn dùng địa chỉ này." }
                }
            }
        }
        findBtn.setOnClickListener {
            status.text = "Đang tìm trong mạng nhà (khoảng 10 giây)…"
            discover { found ->
                if (found != null) { input.setText(found.removePrefix("http://")); status.text = "Đã tìm thấy. Bấm Lưu." }
                else status.text = "Không tìm thấy. Hãy nhập địa chỉ IP của máy chủ."
            }
        }
        closeBtn.setOnClickListener {
            dlg.dismiss()
            if (first && server == null) finish()
        }
        // bấm "Xong" trên bàn phím = Lưu
        input.setOnEditorActionListener { _, id, _ ->
            if (id == EditorInfo.IME_ACTION_DONE) { saveBtn.performClick(); true } else false
        }
        // remote: ô nhập không tự chuyển xuống mục dưới khi bấm xuống, chuyển giúp
        input.setOnKeyListener { v, code, ev ->
            if (ev.action == KeyEvent.ACTION_DOWN && code == KeyEvent.KEYCODE_DPAD_DOWN)
                v.focusSearch(View.FOCUS_DOWN)?.requestFocus() ?: false
            else false
        }
        dlg.setOnShowListener { if (first) input.requestFocus() else closeBtn.requestFocus() }
        settingsRefresh = { refreshOverlay() }
        dlg.setOnDismissListener { settingsRefresh = null }
        dlg.show()
        dlg.window?.decorView?.let(::focusRing)
    }

    // ---------------- cầu nối với trang web ----------------

    inner class Bridge {
        @JavascriptInterface fun settings() { ui.post { showSettings() } }
        @JavascriptInterface fun current(cam: String) { ui.post { setCurrent(cam) } }
        @JavascriptInterface fun pip(cam: String) { ui.post { minimize(cam.ifEmpty { currentCam }, fromHome = false) } }
    }

    private fun setCurrent(cam: String) {
        currentCam = cam.ifEmpty { null }
        if (currentCam != null) window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
        else window.clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
        // bấm Home không tự thu vào góc nữa: chỉ khi chọn một camera rồi bấm OK lần nữa (hoặc nút "Thu nhỏ")
        if (Build.VERSION.SDK_INT >= 31 && pipSupported()) setPictureInPictureParams(pipParams(autoEnter = false))
    }

    // ---------------- thu nhỏ: ô nổi (chọn được góc, cỡ) hoặc PiP của hệ thống ----------------

    private fun inPip() = Build.VERSION.SDK_INT >= 24 && isInPictureInPictureMode

    private fun pipSupported() = Build.VERSION.SDK_INT >= 26 &&
        packageManager.hasSystemFeature(PackageManager.FEATURE_PICTURE_IN_PICTURE)

    /** Có quyền hiển thị trên app khác: ô nổi đúng góc / cỡ đã chọn; không thì PiP của hệ thống. */
    private fun minimize(cam: String?, fromHome: Boolean) {
        if (cam == null) return toast("Chọn một camera trước")
        val base = server ?: return
        if (OverlayService.canShow(this)) {
            OverlayService.start(this, base, cam)
            if (!fromHome) moveTaskToBack(true)   // bấm nút "Thu nhỏ": về màn hình trước đó, ô nổi ở lại
        } else enterPip(cam)
    }

    private val pipReceiver = object : BroadcastReceiver() {
        override fun onReceive(ctx: Context, intent: Intent) {
            when (intent.action) {
                ACTION_NEXT -> pipPlayer?.next()
                ACTION_SOUND -> pipPlayer?.toggleSound()
            }
        }
    }

    private fun registerPipReceiver() {
        val f = IntentFilter().apply { addAction(ACTION_NEXT); addAction(ACTION_SOUND) }
        if (Build.VERSION.SDK_INT >= 33) registerReceiver(pipReceiver, f, RECEIVER_NOT_EXPORTED)
        else registerReceiver(pipReceiver, f)
    }

    private fun pipParams(autoEnter: Boolean = false): PictureInPictureParams {
        fun action(act: String, icon: Int, title: String, code: Int): RemoteAction {
            val pi = PendingIntent.getBroadcast(this, code, Intent(act).setPackage(packageName),
                PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT)
            return RemoteAction(Icon.createWithResource(this, icon), title, title, pi)
        }
        val muted = pipPlayer?.muted ?: true
        val actions = listOf(
            action(ACTION_NEXT, android.R.drawable.ic_media_next, "Camera kế", 1),
            if (muted) action(ACTION_SOUND, android.R.drawable.ic_lock_silent_mode_off, "Bật tiếng", 2)
            else action(ACTION_SOUND, android.R.drawable.ic_lock_silent_mode, "Tắt tiếng", 2),
        )
        val b = PictureInPictureParams.Builder().setAspectRatio(Rational(16, 9)).setActions(actions)
        if (Build.VERSION.SDK_INT >= 31) b.setAutoEnterEnabled(autoEnter).setSeamlessResizeEnabled(false)
        return b.build()
    }

    private fun enterPip(cam: String) {
        if (!pipSupported()) return toast("TV này không hỗ trợ thu nhỏ góc màn hình. Hãy cấp quyền \"Hiển thị trên ứng dụng khác\" ở ⚙ Cài đặt.")
        pipCam = cam
        try {
            enterPictureInPictureMode(pipParams(autoEnter = false))
        } catch (e: Exception) {
            toast("Không thu nhỏ được: ${e.message}")
        }
    }

    override fun onPictureInPictureModeChanged(inPip: Boolean, newConfig: Configuration) {
        super.onPictureInPictureModeChanged(inPip, newConfig)
        if (inPip) {
            hideCustomView()
            web.onPause()                 // trang web ngừng các luồng của nó (trang bị ẩn)
            web.visibility = View.INVISIBLE
            errorBox.visibility = View.GONE
            playerView.visibility = View.VISIBLE
            val base = server ?: return
            pipPlayer?.stop()
            pipPlayer = CamPlayer(this, base, playerView, pipLabel, active = { inPip() },
                onMutedChanged = { if (Build.VERSION.SDK_INT >= 26 && inPip()) setPictureInPictureParams(pipParams()) }).also {
                it.loadCameras()
                (pipCam ?: currentCam)?.let(it::start)
            }
        } else {
            pipPlayer?.stop()
            pipPlayer = null
            playerView.visibility = View.GONE
            pipLabel.visibility = View.GONE
            web.visibility = View.VISIBLE
            if (!stopped) { web.onResume(); web.requestFocus() }
        }
    }

    // ---------------- vòng đời, phím ----------------

    override fun onStart() {
        super.onStart()
        stopped = false
        OverlayService.stop(this)         // mở lại app: tắt ô nổi
        settingsRefresh?.invoke()         // vừa cấp quyền ở màn Cài đặt của TV
        web.resumeTimers()
        if (!inPip()) web.onResume()
    }

    override fun onResume() {
        super.onResume()
        settingsRefresh?.invoke()         // màn cấp quyền của Android TV là khung bên cạnh: app chỉ tạm dừng, không dừng hẳn
    }

    override fun onStop() {
        super.onStop()
        stopped = true
        pipPlayer?.stop()                 // đóng ô nhỏ hoặc rời app: ngắt luồng
        CookieManager.getInstance().flush()
        web.onPause()
        web.pauseTimers()
    }

    override fun onDestroy() {
        unregisterReceiver(pipReceiver)
        pipPlayer?.stop()
        web.destroy()
        super.onDestroy()
    }

    @Deprecated("Deprecated in Java")
    override fun onBackPressed() {
        when {
            customView != null -> hideCustomView()
            errorBox.visibility == View.VISIBLE -> finish()
            web.canGoBack() -> web.goBack()
            System.currentTimeMillis() - lastBack < 2000 -> finish()
            else -> { lastBack = System.currentTimeMillis(); Toast.makeText(this, "Bấm Quay lại lần nữa để thoát", Toast.LENGTH_SHORT).show() }
        }
    }

    override fun onKeyDown(keyCode: Int, event: KeyEvent): Boolean {
        // nút Menu của remote: mở cài đặt
        if (keyCode == KeyEvent.KEYCODE_MENU) { showSettings(); return true }
        return super.onKeyDown(keyCode, event)
    }

    companion object {
        private const val ACTION_NEXT = "com.cameraai.tv.PIP_NEXT"
        private const val ACTION_SOUND = "com.cameraai.tv.PIP_SOUND"
    }
}
