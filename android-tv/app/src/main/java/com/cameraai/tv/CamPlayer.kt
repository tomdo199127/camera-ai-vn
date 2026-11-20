package com.cameraai.tv

import android.content.Context
import android.os.Handler
import android.os.Looper
import android.view.View
import android.webkit.CookieManager
import android.widget.TextView
import androidx.media3.common.C
import androidx.media3.common.MediaItem
import androidx.media3.common.PlaybackException
import androidx.media3.common.Player
import androidx.media3.datasource.DefaultHttpDataSource
import androidx.media3.exoplayer.ExoPlayer
import androidx.media3.exoplayer.hls.HlsMediaSource
import androidx.media3.ui.PlayerView
import org.json.JSONArray
import org.json.JSONObject
import java.net.HttpURLConnection
import java.net.URL
import java.net.URLEncoder
import kotlin.concurrent.thread

/**
 * Phát một camera trong ô nhỏ (PiP của hệ thống hoặc ô nổi): xin luồng HLS chất lượng thấp của máy chủ bằng phiên
 * đăng nhập (cookie) của WebView, phát bằng ExoPlayer, mất kết nối thì tự nối lại.
 */
class CamPlayer(
    private val ctx: Context,
    private val server: String,
    private val view: PlayerView,
    private val label: TextView,
    private val active: () -> Boolean,           // ô nhỏ còn đang hiện không (không thì thôi nối lại)
    private val onMutedChanged: () -> Unit = {},
) {
    private val ui = Handler(Looper.getMainLooper())
    private var player: ExoPlayer? = null
    private var gen = 0
    var cam: String? = null
        private set
    var muted = true
        private set
    var cameras: List<Pair<String, String>> = emptyList()  // (id, tên)
        private set

    fun loadCameras() = thread {
        val list = try {
            val arr = JSONArray(httpGet(ctx, server, "/api/cameras"))
            (0 until arr.length()).map { arr.getJSONObject(it) }.map { it.getString("id") to it.optString("name", it.getString("id")) }
        } catch (e: Exception) { null }
        if (list != null) ui.post { cameras = list; cam?.let { showLabel(name(it)) } }
    }

    fun name(id: String) = cameras.firstOrNull { it.first == id }?.second ?: id

    fun showLabel(text: String, ms: Long = 3000) {
        label.text = text
        label.visibility = View.VISIBLE
        ui.postDelayed({ if (label.text == text) label.visibility = View.GONE }, ms)
    }

    fun next() {
        if (cameras.isEmpty()) return
        val i = cameras.indexOfFirst { it.first == cam }
        start(cameras[(i + 1) % cameras.size].first)
    }

    fun toggleSound() {
        muted = !muted
        player?.let { applyAudio(it) }
        cam?.let { showLabel(name(it) + if (muted) " 🔇" else " 🔊") }
        onMutedChanged()
    }

    fun start(id: String) {
        stop()
        cam = id
        val g = gen
        showLabel(name(id))
        thread {
            val url = try {
                server + JSONObject(httpGet(ctx, server, "/api/live/${URLEncoder.encode(id, "UTF-8")}/hls?sd=1")).getString("url")
            } catch (e: Exception) {
                ui.post { if (g == gen) { showLabel("Không mở được ${name(id)}: ${e.message}", 5000); retry(id, g) } }
                return@thread
            }
            ui.post {
                if (g != gen || !active()) return@post
                val src = HlsMediaSource.Factory(DefaultHttpDataSource.Factory().setUserAgent("CameraAITV/1.0"))
                    .createMediaSource(MediaItem.fromUri(url))
                val p = ExoPlayer.Builder(ctx).build()
                applyAudio(p)
                p.addListener(object : Player.Listener {
                    override fun onPlayerError(error: PlaybackException) {
                        if (g != gen) return
                        if (!muted && error.errorCode in DECODE_ERRORS) {
                            // tiếng camera (FLAC) TV không giải được: phát tiếp hình, không tiếng
                            muted = true
                            applyAudio(p)
                            p.prepare()
                            showLabel("TV không phát được tiếng của camera này", 4000)
                            onMutedChanged()
                            return
                        }
                        showLabel("Mất kết nối, đang nối lại…", 4000)
                        retry(id, g)
                    }
                })
                p.setMediaSource(src)
                p.playWhenReady = true
                p.prepare()
                view.player = p
                player = p
            }
        }
    }

    fun stop() {
        gen++
        player?.release()
        player = null
        view.player = null
    }

    /** Tắt tiếng thì bỏ hẳn kênh tiếng (khỏi giải mã); bật tiếng thì chọn lại kênh tiếng. */
    private fun applyAudio(p: ExoPlayer) {
        p.trackSelectionParameters = p.trackSelectionParameters.buildUpon()
            .setTrackTypeDisabled(C.TRACK_TYPE_AUDIO, muted).build()
        p.volume = if (muted) 0f else 1f
    }

    private fun retry(id: String, g: Int) {
        ui.postDelayed({ if (g == gen && active()) start(id) }, 4000)
    }

    companion object {
        private val DECODE_ERRORS = setOf(
            PlaybackException.ERROR_CODE_DECODER_INIT_FAILED, PlaybackException.ERROR_CODE_DECODER_QUERY_FAILED,
            PlaybackException.ERROR_CODE_DECODING_FAILED, PlaybackException.ERROR_CODE_DECODING_FORMAT_UNSUPPORTED,
            PlaybackException.ERROR_CODE_DECODING_FORMAT_EXCEEDS_CAPABILITIES, PlaybackException.ERROR_CODE_AUDIO_TRACK_INIT_FAILED,
        )

        /** Gọi API của máy chủ bằng phiên đăng nhập (cookie) của WebView. */
        fun httpGet(ctx: Context, base: String, path: String): String {
            val c = URL(base + path).openConnection() as HttpURLConnection
            c.connectTimeout = 5000
            c.readTimeout = 10000
            CookieManager.getInstance().getCookie(base)?.let { c.setRequestProperty("Cookie", it) }
            try {
                if (c.responseCode == 401) throw IllegalStateException("chưa đăng nhập")
                if (c.responseCode != 200) throw IllegalStateException("lỗi ${c.responseCode}")
                return c.inputStream.bufferedReader().use { it.readText() }
            } finally { c.disconnect() }
        }
    }
}
