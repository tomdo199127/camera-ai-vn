package com.cameraai.tv

import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.Service
import android.content.Context
import android.content.Intent
import android.content.pm.ServiceInfo
import android.graphics.Color
import android.graphics.PixelFormat
import android.os.Build
import android.os.IBinder
import android.provider.Settings
import android.util.TypedValue
import android.os.Handler
import android.os.Looper
import android.view.Gravity
import android.view.KeyEvent
import android.view.WindowManager
import android.widget.FrameLayout
import android.widget.TextView
import androidx.media3.ui.AspectRatioFrameLayout
import androidx.media3.ui.PlayerView

/**
 * Ô nổi: một camera trong khung nhỏ nằm trên mọi app khác, ở góc và cỡ đã chọn trong Cài đặt.
 * Cần quyền "Hiển thị trên ứng dụng khác". Tắt: bấm Quay lại trong vài giây đầu (ô nhận phím lúc đó),
 * hoặc mở lại app Camera AI. Sau vài giây ô thôi nhận phím để remote điều khiển app đang xem bình thường.
 */
class OverlayService : Service() {
    private var root: FrameLayout? = null
    private var cam: CamPlayer? = null
    private val ui = Handler(Looper.getMainLooper())
    private var lp: WindowManager.LayoutParams? = null
    private var hint: TextView? = null

    override fun onBind(intent: Intent?): IBinder? = null

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        val server = intent?.getStringExtra(EXTRA_SERVER)
        val id = intent?.getStringExtra(EXTRA_CAM)
        if (server == null || id == null || !canShow(this)) { stopSelf(); return START_NOT_STICKY }
        goForeground()
        show(server, id)
        return START_NOT_STICKY
    }

    private fun goForeground() {
        val nm = getSystemService(NotificationManager::class.java)
        val b = if (Build.VERSION.SDK_INT >= 26) {
            nm.createNotificationChannel(NotificationChannel("overlay", "Ô camera nổi", NotificationManager.IMPORTANCE_LOW))
            Notification.Builder(this, "overlay")
        } else @Suppress("DEPRECATION") Notification.Builder(this)
        val open = PendingIntent.getActivity(this, 0, Intent(this, MainActivity::class.java), PendingIntent.FLAG_IMMUTABLE)
        val n = b.setContentTitle("Camera AI").setContentText("Đang hiện camera ở góc màn hình")
            .setSmallIcon(android.R.drawable.ic_menu_camera).setContentIntent(open).build()
        if (Build.VERSION.SDK_INT >= 29) startForeground(1, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK)
        else startForeground(1, n)
    }

    private fun show(server: String, id: String) {
        removeView()
        val prefs = getSharedPreferences("app", MODE_PRIVATE)
        val corner = prefs.getString("corner", "tr") ?: "tr"
        val frac = SIZES[prefs.getString("size", "m")] ?: 0.33f
        val dm = resources.displayMetrics
        val w = (maxOf(dm.widthPixels, dm.heightPixels) * frac).toInt()
        val h = w * 9 / 16
        val margin = TypedValue.applyDimension(TypedValue.COMPLEX_UNIT_DIP, 24f, dm).toInt()

        val pv = PlayerView(this).apply {
            useController = false
            resizeMode = AspectRatioFrameLayout.RESIZE_MODE_FIT
            setShutterBackgroundColor(Color.BLACK)
            keepScreenOn = true
        }
        val label = TextView(this).apply {
            setTextColor(Color.WHITE)
            setTextSize(TypedValue.COMPLEX_UNIT_SP, 12f)
            background = Ui.box(this@OverlayService, Ui.SCRIM, 99)
            setPadding(20, 6, 20, 6)
        }
        val tip = TextView(this).apply {
            text = "Quay lại: tắt ô nhỏ"
            setTextColor(Color.WHITE)
            setTextSize(TypedValue.COMPLEX_UNIT_SP, 13f)
            background = Ui.box(this@OverlayService, 0xCC000000.toInt(), 99)
            setPadding(24, 8, 24, 8)
        }
        hint = tip
        val box = object : FrameLayout(this) {
            private var down = -1   // chỉ xử lý phím bấm xuống khi ô đã hiện (lúc nhả nút OK vừa mở ô thì bỏ qua)
            override fun dispatchKeyEvent(ev: KeyEvent): Boolean {
                // ô chỉ nhận phím trong vài giây đầu: Quay lại = tắt; phím khác = thôi nhận phím ngay (trả remote cho app đang xem)
                if (ev.action == KeyEvent.ACTION_DOWN) down = ev.keyCode
                else if (ev.action == KeyEvent.ACTION_UP && ev.keyCode == down) {
                    down = -1
                    if (ev.keyCode in CLOSE_KEYS) stopSelf() else release()
                }
                return true
            }
        }.apply {
            setBackgroundColor(Color.BLACK)
            addView(pv, FrameLayout.LayoutParams(-1, -1))
            addView(label, FrameLayout.LayoutParams(-2, -2, Gravity.TOP or Gravity.START).apply { setMargins(12, 12, 0, 0) })
            addView(tip, FrameLayout.LayoutParams(-2, -2, Gravity.BOTTOM or Gravity.CENTER_HORIZONTAL).apply { bottomMargin = 12 })
            isFocusable = true
            isFocusableInTouchMode = true
        }
        val type = if (Build.VERSION.SDK_INT >= 26) WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY
        else @Suppress("DEPRECATION") WindowManager.LayoutParams.TYPE_PHONE
        val lp = WindowManager.LayoutParams(w, h, type,
            WindowManager.LayoutParams.FLAG_NOT_TOUCH_MODAL or
                WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN or WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON,
            PixelFormat.TRANSLUCENT).apply {
            gravity = (if (corner.startsWith("t")) Gravity.TOP else Gravity.BOTTOM) or
                (if (corner.endsWith("l")) Gravity.START else Gravity.END)
            x = margin
            y = margin
        }
        getSystemService(WindowManager::class.java).addView(box, lp)
        root = box
        this.lp = lp
        box.requestFocus()
        ui.postDelayed({ release() }, CLOSE_WINDOW_MS)
        cam = CamPlayer(this, server, pv, label, active = { root != null }).also {
            it.loadCameras()
            it.start(id)
        }
    }

    /** Thôi nhận phím: remote về lại app đang xem; ô vẫn hiện camera. */
    private fun release() {
        val v = root ?: return
        val p = lp ?: return
        hint?.visibility = android.view.View.GONE
        if (p.flags and WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE != 0) return
        p.flags = p.flags or WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE
        try { getSystemService(WindowManager::class.java).updateViewLayout(v, p) } catch (_: Exception) {}
    }

    private fun removeView() {
        ui.removeCallbacksAndMessages(null)
        cam?.stop()
        cam = null
        root?.let { try { getSystemService(WindowManager::class.java).removeView(it) } catch (_: Exception) {} }
        root = null
    }

    override fun onDestroy() {
        removeView()
        super.onDestroy()
    }

    companion object {
        const val EXTRA_SERVER = "server"
        const val EXTRA_CAM = "cam"
        val SIZES = mapOf("s" to 0.25f, "m" to 0.33f, "l" to 0.42f)
        private const val CLOSE_WINDOW_MS = 6000L
        private val CLOSE_KEYS = setOf(KeyEvent.KEYCODE_BACK, KeyEvent.KEYCODE_ESCAPE)

        fun canShow(ctx: Context) = Build.VERSION.SDK_INT < 23 || Settings.canDrawOverlays(ctx)

        fun start(ctx: Context, server: String, cam: String) {
            val i = Intent(ctx, OverlayService::class.java).putExtra(EXTRA_SERVER, server).putExtra(EXTRA_CAM, cam)
            if (Build.VERSION.SDK_INT >= 26) ctx.startForegroundService(i) else ctx.startService(i)
        }

        fun stop(ctx: Context) = ctx.stopService(Intent(ctx, OverlayService::class.java))
    }
}
