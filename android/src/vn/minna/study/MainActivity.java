package vn.minna.study;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.PermissionRequest;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.io.InputStream;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.FilterInputStream;
import java.util.HashMap;
import java.util.Map;

public class MainActivity extends Activity {
    private static final String HOST = "appassets.androidplatform.net";
    private WebView web;
    private PermissionRequest pendingPermission;

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        web = new WebView(this);
        web.getSettings().setJavaScriptEnabled(true);
        web.getSettings().setDomStorageEnabled(true);
        web.getSettings().setAllowFileAccess(false);
        web.getSettings().setAllowContentAccess(false);
        web.getSettings().setMediaPlaybackRequiresUserGesture(false);
        web.setWebChromeClient(new WebChromeClient() {
            @Override public void onPermissionRequest(PermissionRequest request) {
                runOnUiThread(new Runnable() { @Override public void run() {
                    if (!HOST.equals(request.getOrigin().getHost())) { request.deny(); return; }
                    for (String resource : request.getResources()) {
                        if (!PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(resource)) { request.deny(); return; }
                    }
                    if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) request.grant(request.getResources());
                    else { pendingPermission = request; requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, 1); }
                }});
            }
        });
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                if ("https".equals(uri.getScheme()) && HOST.equals(uri.getHost())) return false;
                if ("https".equals(uri.getScheme()) || "http".equals(uri.getScheme())) {
                    try { startActivity(new Intent(Intent.ACTION_VIEW, uri)); } catch (Exception ignored) { }
                }
                return true;
            }
            @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                if (!"https".equals(uri.getScheme()) || !HOST.equals(uri.getHost())) return null;
                String path = uri.getPath();
                if (path == null || path.contains("..") || path.startsWith("/api/")) return missing();
                if (path.equals("/")) path = "/index.html";
                try {
                    InputStream stream = getAssets().open("web" + path);
                    String lower = path.toLowerCase(java.util.Locale.ROOT);
                    String mime = lower.endsWith(".html") ? "text/html" : lower.endsWith(".js") ? "application/javascript" : lower.endsWith(".css") ? "text/css" : lower.endsWith(".json") ? "application/json" : lower.endsWith(".wasm") ? "application/wasm" : lower.endsWith(".mp3") ? "audio/mpeg" : lower.endsWith(".png") ? "image/png" : lower.endsWith(".svg") ? "image/svg+xml" : "application/octet-stream";
                    Map<String, String> headers = new HashMap<>();
                    headers.put("Cache-Control", "no-cache");
                    headers.put("X-Content-Type-Options", "nosniff");
                    // Media seeking requires byte ranges. Asset streams report the uncompressed size.
                    long size = stream.available();
                    String range = request.getRequestHeaders().get("Range");
                    if (range == null) range = request.getRequestHeaders().get("range");
                    if (range != null && range.matches("bytes=\\d+-\\d*")) {
                        String[] parts = range.substring(6).split("-", -1);
                        long start = Long.parseLong(parts[0]);
                        long end = parts[1].isEmpty() ? size - 1 : Math.min(Long.parseLong(parts[1]), size - 1);
                        if (start < size && end >= start) {
                            long remaining = start;
                            while (remaining > 0) { long skipped = stream.skip(remaining); if (skipped <= 0) throw new IOException("Cannot seek"); remaining -= skipped; }
                            headers.put("Content-Range", "bytes " + start + "-" + end + "/" + size);
                            headers.put("Content-Length", Long.toString(end - start + 1));
                            headers.put("Accept-Ranges", "bytes");
                            final long length = end - start + 1;
                            InputStream bounded = new FilterInputStream(stream) {
                                private long left = length;
                                @Override public int read() throws IOException { if (left == 0) return -1; int b = super.read(); if (b != -1) left--; return b; }
                                @Override public int read(byte[] b, int off, int len) throws IOException { if (left == 0) return -1; int n = super.read(b, off, (int)Math.min(left, len)); if (n > 0) left -= n; return n; }
                            };
                            return new WebResourceResponse(mime, null, 206, "Partial Content", headers, bounded);
                        }
                    }
                    headers.put("Content-Length", Long.toString(size));
                    headers.put("Accept-Ranges", "bytes");
                    return new WebResourceResponse(mime, (mime.startsWith("text/") || mime.contains("javascript") || mime.contains("json")) ? "UTF-8" : null, 200, "OK", headers, stream);
                } catch (Exception e) { return missing(); }
            }
            @Override public void onPageFinished(WebView view, String url) {
                if (url.startsWith("https://" + HOST + "/")) view.evaluateJavascript("document.addEventListener('click',function(e){if(e.target.closest('#google-sign-in')){e.preventDefault();e.stopImmediatePropagation();alert('Bản APK này lưu tiến độ trên thiết bị và chưa hỗ trợ đăng nhập hoặc đồng bộ Google.');}},true);", null);
            }
        });
        setContentView(web);
        web.loadUrl("https://" + HOST + "/index.html");
    }
    private WebResourceResponse missing() {
        return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found", new HashMap<>(), new ByteArrayInputStream(new byte[0]));
    }
    @Override public void onRequestPermissionsResult(int code, String[] permissions, int[] results) {
        super.onRequestPermissionsResult(code, permissions, results);
        if (code == 1 && pendingPermission != null) {
            if (results.length > 0 && results[0] == PackageManager.PERMISSION_GRANTED) pendingPermission.grant(pendingPermission.getResources());
            else pendingPermission.deny();
            pendingPermission = null;
        }
    }
    @Override public void onBackPressed() {
        if (web.canGoBack()) web.goBack(); else super.onBackPressed();
    }
}
