package com.cameraai.tv

import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.Service
import android.content.Context
import android.content.Intent
import android.content.pm.ServiceInfo
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.Color
import android.graphics.PixelFormat
import android.graphics.drawable.GradientDrawable
import android.os.Build
import android.os.Handler
import android.os.IBinder
import android.os.Looper
import android.text.TextUtils
import android.util.TypedValue
import android.view.Gravity
import android.view.KeyEvent
import android.view.View
import android.view.WindowManager
import android.webkit.CookieManager
import android.widget.FrameLayout
import android.widget.ImageView
import android.widget.LinearLayout
import android.widget.TextView
import android.widget.Toast
import org.json.JSONObject
import java.net.HttpURLConnection
import java.net.URL
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale
import kotlin.concurrent.thread

/**
 * Nhận cảnh báo từ máy chủ (đúng những cảnh báo đã gửi Telegram) và hiện một ô báo ở góc TV, nằm trên mọi app:
 * ảnh người/xe + tên vùng + camera + giờ, tự ẩn sau vài giây. Bấm OK khi ô đang hiện: mở camera đó ở ô nổi góc màn
 * hình; phím khác: tắt ô báo.
 * Chạy nền (foreground service), tự bật khi TV khởi động. Hỏi máy chủ kiểu long-poll /api/events/alerts bằng phiên
 * đăng nhập (cookie) của WebView trong app, nên chỉ cần đăng nhập app một lần.
 */
class AlertService : Service() {
    private val ui = Handler(Looper.getMainLooper())
    @Volatile private var running = false
    private var worker: Thread? = null
    @Volatile private var gen = 0          // mỗi lần dựng lại luồng hỏi máy chủ: luồng cũ thấy khác số thì tự thôi
    @Volatile private var lastOk = 0L      // lần cuối hỏi máy chủ thành công (hoặc lúc dựng luồng)
    private var server: String? = null
    private var netCallback: android.net.ConnectivityManager.NetworkCallback? = null
    private val screenOn = object : android.content.BroadcastReceiver() {
        override fun onReceive(c: Context, i: Intent) = kick()   // TV vừa thức dậy: hỏi lại máy chủ ngay
    }
    private var popup: View? = null
    private var popupGen = 0

    override fun onBind(intent: Intent?): IBinder? = null

    override fun onCreate() {
        super.onCreate()
        CookieManager.getInstance()   // khởi tạo kho cookie của WebView trên luồng chính (TV vừa khởi động chưa mở app)
        registerReceiver(screenOn, android.content.IntentFilter(Intent.ACTION_SCREEN_ON))
        try {
            val cm = getSystemService(android.net.ConnectivityManager::class.java)
            netCallback = object : android.net.ConnectivityManager.NetworkCallback() {
                override fun onAvailable(n: android.net.Network) = kick()   // có mạng lại
            }.also { if (Build.VERSION.SDK_INT >= 24) cm.registerDefaultNetworkCallback(it) }
        } catch (_: Exception) {}
        scheduleKeepAlive(this)
    }

    /** Hỏi lại ngay (đang chờ giữa 2 lần thử thì thôi chờ); luồng chết thì dựng lại. */
    private fun kick() {
        ui.post {
            val base = server ?: return@post
            if (worker?.isAlive == true) worker?.interrupt() else startWorker(base)
        }
    }

    private fun startWorker(base: String) {
        server = base
        val g = ++gen
        lastOk = System.currentTimeMillis()
        worker?.interrupt()
        worker = thread(name = "alerts") { loop(base, g) }
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        val prefs = getSharedPreferences("app", MODE_PRIVATE)
        val base = prefs.getString("server", null)
        if (base == null || !enabled(this)) { stopSelf(); return START_NOT_STICKY }
        goForeground()
        if (intent?.action == ACTION_TEST) { test(base); }
        running = true
        // máy chủ mới, luồng đã chết, hoặc 3 phút liền không hỏi được (kẹt / TV vừa ngủ dậy): dựng lại luồng
        if (base != server || worker?.isAlive != true || System.currentTimeMillis() - lastOk > STUCK_MS) startWorker(base)
        return START_STICKY
    }

    override fun onDestroy() {
        running = false
        gen++
        worker?.interrupt()
        try { unregisterReceiver(screenOn) } catch (_: Exception) {}
        netCallback?.let { try { getSystemService(android.net.ConnectivityManager::class.java).unregisterNetworkCallback(it) } catch (_: Exception) {} }
        hidePopup()
        super.onDestroy()
    }

    private fun goForeground() {
        val nm = getSystemService(NotificationManager::class.java)
        val b = if (Build.VERSION.SDK_INT >= 26) {
            nm.createNotificationChannel(NotificationChannel("alerts", "Nhận cảnh báo camera", NotificationManager.IMPORTANCE_MIN))
            Notification.Builder(this, "alerts")
        } else @Suppress("DEPRECATION") Notification.Builder(this)
        val open = PendingIntent.getActivity(this, 0, Intent(this, MainActivity::class.java), PendingIntent.FLAG_IMMUTABLE)
        val n = b.setContentTitle("Camera AI").setContentText("Đang nhận cảnh báo để báo lên TV")
            .setSmallIcon(android.R.drawable.ic_menu_camera).setContentIntent(open).build()
        if (Build.VERSION.SDK_INT >= 29) startForeground(2, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_DATA_SYNC)
        else startForeground(2, n)
    }

    // ---------------- hỏi máy chủ ----------------

    private fun loop(base: String, g: Int) {
        var after = 0L
        var fails = 0
        while (running && g == gen) {
            try {
                val js = JSONObject(get(base, "/api/events/alerts?after=$after&wait=25", 40_000))
                val items = js.getJSONArray("items")
                // lần đầu (after = 0) máy chủ chỉ trả id mới nhất: không hiện lại cảnh báo cũ
                if (after > 0 && items.length() > 0) {
                    val e = items.getJSONObject(items.length() - 1)
                    // TV vừa thức dậy / mất mạng lâu: cảnh báo đã cũ thì thôi
                    if (System.currentTimeMillis() / 1000.0 - e.optDouble("ts", 0.0) < STALE_SECS) show(base, e)
                }
                after = js.getLong("last")
                fails = 0
                lastOk = System.currentTimeMillis()
            } catch (e: InterruptedException) {
                continue                  // bị gọi dậy (TV thức / có mạng): hỏi lại ngay, vòng lặp tự thôi nếu đã có luồng mới
            } catch (e: Throwable) {      // bắt cả lỗi nặng (thiếu bộ nhớ khi giải ảnh…): luồng không được chết
                fails++
                // chưa đăng nhập app: chờ lâu hơn; mất mạng / máy chủ khởi động lại: thử lại nhanh rồi giãn dần
                val wait = if (e is AuthException) 30_000L else minOf(30_000L, 1000L shl minOf(fails, 5))
                try { Thread.sleep(wait) } catch (_: InterruptedException) {}
            }
        }
    }

    private class AuthException : Exception("chưa đăng nhập")

    private fun open(base: String, path: String, timeout: Int): HttpURLConnection {
        val c = URL(base + path).openConnection() as HttpURLConnection
        c.connectTimeout = 5000
        c.readTimeout = timeout
        CookieManager.getInstance().getCookie(base)?.let { c.setRequestProperty("Cookie", it) }
        if (c.responseCode == 401) { c.disconnect(); throw AuthException() }
        if (c.responseCode != 200) { c.disconnect(); throw IllegalStateException("lỗi ${c.responseCode}") }
        return c
    }

    private fun get(base: String, path: String, timeout: Int): String {
        val c = open(base, path, timeout)
        try { return c.inputStream.bufferedReader().use { it.readText() } } finally { c.disconnect() }
    }

    private fun image(base: String, rel: String, maxW: Int): Bitmap? = try {
        val c = open(base, "/images/" + rel.split('/').joinToString("/") { java.net.URLEncoder.encode(it, "UTF-8").replace("+", "%20") }, 10_000)
        val bytes = try { c.inputStream.use { it.readBytes() } } finally { c.disconnect() }
        val o = BitmapFactory.Options().apply { inJustDecodeBounds = true }
        BitmapFactory.decodeByteArray(bytes, 0, bytes.size, o)
        var s = 1
        while (o.outWidth / (s * 2) >= maxW) s *= 2
        BitmapFactory.decodeByteArray(bytes, 0, bytes.size, BitmapFactory.Options().apply { inSampleSize = s })
    } catch (e: Exception) { null }

    /** Nút "Thử ô báo" trong Cài đặt: hiện cảnh báo vùng gần nhất (dù có gửi Telegram hay không). */
    private fun test(base: String) = thread {
        try {
            val items = JSONObject(get(base, "/api/events?kind=zone&limit=1", 10_000)).getJSONArray("items")
            if (items.length() == 0) throw IllegalStateException("chưa có cảnh báo nào")
            show(base, items.getJSONObject(0), test = true)
        } catch (e: Exception) {
            ui.post { Toast.makeText(this, "Không lấy được cảnh báo để thử: ${e.message}", Toast.LENGTH_LONG).show() }
        }
    }

    // ---------------- ô báo ----------------

    /** Gọi trên luồng nền: tải ảnh trước rồi mới hiện. */
    private fun show(base: String, e: JSONObject, test: Boolean = false) {
        val prefs = getSharedPreferences("app", MODE_PRIVATE)
        val size = prefs.getString("alert_size", "m") ?: "m"
        val h = dp(HEIGHTS[size] ?: 130)
        val crop = e.optString("img").takeIf { it.isNotEmpty() }?.let { image(base, it, h * 2) }
        val frame = e.optString("frame_img").takeIf { it.isNotEmpty() }?.let { image(base, it, h * 16 / 9 * 2) }
        val cam = e.optString("camera")
        val camName = e.optString("camera_name").ifEmpty { cam }
        val where = e.optString("zone_name").takeIf { it.isNotEmpty() && it != "null" }
        val title = e.optString("label", "Cảnh báo") + " · " + (where ?: camName)
        val time = SimpleDateFormat("HH:mm:ss", Locale.US).format(Date((e.optDouble("ts", 0.0) * 1000).toLong()))
        val sub = (if (test) "Thử · " else "") + (if (where != null) "$camName · " else "") + time
        ui.post { addPopup(base, cam, title, sub, crop, frame, h) }
    }

    private fun dp(v: Int) = TypedValue.applyDimension(TypedValue.COMPLEX_UNIT_DIP, v.toFloat(), resources.displayMetrics).toInt()

    private fun addPopup(base: String, cam: String, title: String, sub: String, crop: Bitmap?, frame: Bitmap?, h: Int) {
        if (!OverlayService.canShow(this)) {
            // chưa cấp quyền hiển thị trên app khác: chỉ báo bằng dòng chữ của hệ thống
            Toast.makeText(this, "$title\n$sub", Toast.LENGTH_LONG).show()
            return
        }
        hidePopup()
        val gen = ++popupGen
        val pad = dp(6)
        val images = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL }
        fun pic(b: Bitmap, w: Int) = ImageView(this).apply {
            setImageBitmap(b)
            scaleType = ImageView.ScaleType.CENTER_CROP
            setBackgroundColor(Color.BLACK)
            layoutParams = LinearLayout.LayoutParams(w, h).apply { marginEnd = pad }
        }
        crop?.let { images.addView(pic(it, minOf(h, maxOf(h / 2, h * it.width / maxOf(1, it.height))))) }
        frame?.let { images.addView(pic(it, h * 16 / 9)) }
        val text = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(0, pad, 0, 0)
            addView(TextView(this@AlertService).apply {
                this.text = title
                setTextColor(Color.WHITE)
                setTextSize(TypedValue.COMPLEX_UNIT_SP, 16f)
                setTypeface(typeface, android.graphics.Typeface.BOLD)
                maxLines = 1
                ellipsize = TextUtils.TruncateAt.END
            })
            addView(LinearLayout(this@AlertService).apply {
                orientation = LinearLayout.HORIZONTAL
                addView(TextView(this@AlertService).apply {
                    this.text = sub
                    setTextColor(0xFFCCCCCC.toInt())
                    setTextSize(TypedValue.COMPLEX_UNIT_SP, 13f)
                }, LinearLayout.LayoutParams(0, -2, 1f))
                addView(TextView(this@AlertService).apply {
                    this.text = "OK: xem trực tiếp"
                    setTextColor(0xFFFFB74D.toInt())
                    setTextSize(TypedValue.COMPLEX_UNIT_SP, 12f)
                })
            })
        }
        val card = object : LinearLayout(this) {
            private var down = -1   // chỉ xử lý phím bấm xuống khi ô đã hiện
            override fun dispatchKeyEvent(ev: KeyEvent): Boolean {
                if (ev.action == KeyEvent.ACTION_DOWN) { down = ev.keyCode; return true }
                if (ev.action != KeyEvent.ACTION_UP || ev.keyCode != down) return true
                hidePopup()
                if (ev.keyCode in OK_KEYS) OverlayService.start(this@AlertService, base, cam)
                return true
            }
        }.apply {
            orientation = LinearLayout.VERTICAL
            setPadding(pad * 2, pad * 2, pad * 2, pad * 2)
            background = GradientDrawable().apply {
                setColor(0xE6181B21.toInt())
                cornerRadius = dp(10).toFloat()
                setStroke(dp(2), 0xFFFF9800.toInt())
            }
            isFocusable = true
            isFocusableInTouchMode = true
            setOnClickListener { hidePopup(); OverlayService.start(this@AlertService, base, cam) }
            if (images.childCount > 0) addView(images)
            addView(text, LinearLayout.LayoutParams(if (images.childCount > 0) -1 else dp(320), -2))
        }
        val corner = getSharedPreferences("app", MODE_PRIVATE).getString("alert_corner", "tr") ?: "tr"
        val type = if (Build.VERSION.SDK_INT >= 26) WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY
        else @Suppress("DEPRECATION") WindowManager.LayoutParams.TYPE_PHONE
        val lp = WindowManager.LayoutParams(-2, -2, type,
            WindowManager.LayoutParams.FLAG_NOT_TOUCH_MODAL or WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN,
            PixelFormat.TRANSLUCENT).apply {
            gravity = (if (corner.startsWith("t")) Gravity.TOP else Gravity.BOTTOM) or
                (if (corner.endsWith("l")) Gravity.START else Gravity.END)
            x = dp(24)
            y = dp(24)
        }
        try {
            getSystemService(WindowManager::class.java).addView(card, lp)
        } catch (e: Exception) {
            Toast.makeText(this, "$title\n$sub", Toast.LENGTH_LONG).show()
            return
        }
        popup = card
        card.requestFocus()
        ui.postDelayed({ if (gen == popupGen) hidePopup() }, SHOW_MS)
    }

    private fun hidePopup() {
        popup?.let { try { getSystemService(WindowManager::class.java).removeView(it) } catch (_: Exception) {} }
        popup = null
    }

    companion object {
        const val ACTION_TEST = "com.cameraai.tv.ALERT_TEST"
        private const val SHOW_MS = 10_000L
        private const val STALE_SECS = 120
        private const val STUCK_MS = 180_000L
        const val ACTION_KEEPALIVE = "com.cameraai.tv.ALERT_KEEPALIVE"

        /** Bộ canh: 15 phút một lần (khi TV đang thức) gọi lại dịch vụ; dịch vụ bị hệ thống tắt / luồng kẹt thì dựng lại. */
        fun scheduleKeepAlive(ctx: Context) {
            val pi = PendingIntent.getBroadcast(ctx, 7, Intent(ctx, BootReceiver::class.java).setAction(ACTION_KEEPALIVE),
                PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT)
            val am = ctx.getSystemService(android.app.AlarmManager::class.java)
            am.setInexactRepeating(android.app.AlarmManager.ELAPSED_REALTIME,
                android.os.SystemClock.elapsedRealtime() + android.app.AlarmManager.INTERVAL_FIFTEEN_MINUTES,
                android.app.AlarmManager.INTERVAL_FIFTEEN_MINUTES, pi)
        }
        private val HEIGHTS = mapOf("s" to 100, "m" to 130, "l" to 170)
        private val OK_KEYS = setOf(KeyEvent.KEYCODE_DPAD_CENTER, KeyEvent.KEYCODE_ENTER, KeyEvent.KEYCODE_NUMPAD_ENTER)

        fun enabled(ctx: Context) = ctx.getSharedPreferences("app", Context.MODE_PRIVATE).getString("alerts", "1") == "1"

        /** Bật (hoặc khởi động lại với máy chủ mới) nếu đang chọn báo cảnh báo; không thì tắt. */
        fun sync(ctx: Context, test: Boolean = false) {
            val prefs = ctx.getSharedPreferences("app", Context.MODE_PRIVATE)
            if (!enabled(ctx) || prefs.getString("server", null) == null) {
                ctx.stopService(Intent(ctx, AlertService::class.java))
                return
            }
            val i = Intent(ctx, AlertService::class.java).apply { if (test) action = ACTION_TEST }
            try {
                if (Build.VERSION.SDK_INT >= 26) ctx.startForegroundService(i) else ctx.startService(i)
            } catch (_: Exception) {}
        }
    }
}
