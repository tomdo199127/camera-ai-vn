# cầu nối JavaScript của WebView: giữ tên hàm để trang web gọi được
-keepclassmembers class com.cameraai.tv.MainActivity$Bridge {
    @android.webkit.JavascriptInterface <methods>;
}
