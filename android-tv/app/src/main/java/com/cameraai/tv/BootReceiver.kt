package com.cameraai.tv

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent

/** TV khởi động xong, app vừa được cập nhật, hoặc tới giờ của bộ canh 15 phút: bật lại dịch vụ nhận cảnh báo
 *  nếu đang chọn báo lên TV (đang chạy rồi thì dịch vụ chỉ kiểm tra luồng hỏi máy chủ còn sống không). */
class BootReceiver : BroadcastReceiver() {
    override fun onReceive(ctx: Context, intent: Intent) {
        if (intent.action in setOf(Intent.ACTION_BOOT_COMPLETED, Intent.ACTION_MY_PACKAGE_REPLACED,
                "android.intent.action.QUICKBOOT_POWERON", AlertService.ACTION_KEEPALIVE))
            AlertService.sync(ctx)
    }
}
