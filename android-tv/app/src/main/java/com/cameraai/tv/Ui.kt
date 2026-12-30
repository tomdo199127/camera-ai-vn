package com.cameraai.tv

import android.content.Context
import android.graphics.Color
import android.graphics.Outline
import android.graphics.drawable.GradientDrawable
import android.util.TypedValue
import android.view.View
import android.view.ViewOutlineProvider
import android.widget.Button

/** Màu và nút dùng chung, khớp bảng màu nền tối của trang web (static/style.css). */
object Ui {
    val BG = 0xFF0F1012.toInt()
    val SURFACE = 0xFF17181B.toInt()
    val SURFACE_2 = 0xFF212327.toInt()
    val BORDER = 0xFF292B30.toInt()
    val TEXT = 0xFFF1F2F4.toInt()
    val MUTED = 0xFF9A9EA6.toInt()
    val ACCENT = 0xFF4FD9C8.toInt()   // chữ, dấu nhấn
    val SOLID = 0xFF2DD4BF.toInt()    // nút chính
    val SOLID_TEXT = 0xFF05201C.toInt()
    val FOCUS = 0xFF2DD4BF.toInt()   // ô đang đứng khi dùng remote (html.tv trong style.css)
    const val PRIMARY = "primary"            // nút nền xanh ngọc: viền khi đứng vào phải là màu trắng mới thấy
    val SCRIM = 0xB3000000.toInt()

    fun dp(ctx: Context, v: Int) =
        TypedValue.applyDimension(TypedValue.COMPLEX_UNIT_DIP, v.toFloat(), ctx.resources.displayMetrics).toInt()

    fun box(ctx: Context, color: Int, radius: Int, stroke: Int = 0) = GradientDrawable().apply {
        setColor(color)
        cornerRadius = dp(ctx, radius).toFloat()
        if (stroke != 0) setStroke(dp(ctx, 1), stroke)
    }

    /** Bo góc cả phần con (ảnh, video) bên trong. */
    fun round(v: View, radius: Int) {
        val r = dp(v.context, radius).toFloat()
        v.outlineProvider = object : ViewOutlineProvider() {
            override fun getOutline(view: View, o: Outline) = o.setRoundRect(0, 0, view.width, view.height, r)
        }
        v.clipToOutline = true
    }

    /** Nút phẳng như trên web; primary = nền xanh ngọc. */
    fun button(b: Button, primary: Boolean = false) = b.apply {
        if (primary) tag = PRIMARY
        isAllCaps = false
        stateListAnimator = null
        setTextSize(TypedValue.COMPLEX_UNIT_SP, 15f)
        setTextColor(if (primary) SOLID_TEXT else TEXT)
        background = box(context, if (primary) SOLID else SURFACE_2, 10)
        minHeight = 0; minimumHeight = 0
        setPadding(dp(context, 18), dp(context, 10), dp(context, 18), dp(context, 10))
    }
}
