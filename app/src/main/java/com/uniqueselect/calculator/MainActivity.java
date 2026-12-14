package com.uniqueselect.calculator;

import android.app.Activity;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.graphics.drawable.ColorDrawable;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.HapticFeedbackConstants;
import android.view.View;
import android.view.Window;
import android.view.WindowInsets;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;

import org.json.JSONObject;

public class MainActivity extends Activity {
    private static final String PREFS = "calculator_settings";
    private static final String PREF_THEME = "theme_color";
    private static final String PREF_HAPTIC = "haptic_enabled";
    private static final String DEFAULT_THEME = "#FF7847";
    private static final String REPO_URL = "https://github.com/uniqueselect/Calculator/";

    private FrameLayout rootContainer;
    private WebView webView;
    private boolean pageReady;
    private volatile boolean modalOpen;
    private final CalculatorBridge bridge = new CalculatorBridge();

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        int bgColor = Color.rgb(12, 15, 20);
        setBars(bgColor);
        getWindow().setBackgroundDrawable(new ColorDrawable(bgColor));

        rootContainer = new FrameLayout(this);
        rootContainer.setBackgroundColor(bgColor);

        webView = new WebView(this);
        webView.setBackgroundColor(bgColor);
        webView.setOverScrollMode(View.OVER_SCROLL_NEVER);
        rootContainer.addView(webView, new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT,
                FrameLayout.LayoutParams.MATCH_PARENT));
        setContentView(rootContainer);

        applySystemBarInsets();

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(true);
        settings.setAllowContentAccess(false);
        settings.setDatabaseEnabled(true);
        settings.setUseWideViewPort(true);
        settings.setLoadWithOverviewMode(true);
        settings.setSupportZoom(false);
        settings.setBuiltInZoomControls(false);

        webView.addJavascriptInterface(bridge, "AndroidCalculator");
        webView.setWebChromeClient(new WebChromeClient());
        webView.setWebViewClient(new WebViewClient() {
            @Override
            public void onPageFinished(WebView view, String url) {
                pageReady = true;
                SharedPreferences prefs = getSharedPreferences(PREFS, MODE_PRIVATE);
                String savedTheme = prefs.getString(PREF_THEME, DEFAULT_THEME);
                boolean haptic = prefs.getBoolean(PREF_HAPTIC, true);
                String js = "if(window.nativeReady) nativeReady("
                        + JSONObject.quote(savedTheme) + "," + (haptic ? "true" : "false") + ");";
                webView.evaluateJavascript(js, null);
            }
        });

        webView.loadUrl("file:///android_asset/webroot/index.html");
    }

    private void applySystemBarInsets() {
        if (Build.VERSION.SDK_INT >= 20) {
            rootContainer.setOnApplyWindowInsetsListener(new View.OnApplyWindowInsetsListener() {
                @Override
                public WindowInsets onApplyWindowInsets(View v, WindowInsets insets) {
                    int left = 0, top = 0, right = 0, bottom = 0;
                    if (Build.VERSION.SDK_INT >= 30) {
                        android.graphics.Insets bars = insets.getInsets(
                                WindowInsets.Type.systemBars() | WindowInsets.Type.ime());
                        left = bars.left;
                        top = bars.top;
                        right = bars.right;
                        bottom = bars.bottom;
                    } else {
                        left = insets.getSystemWindowInsetLeft();
                        top = insets.getSystemWindowInsetTop();
                        right = insets.getSystemWindowInsetRight();
                        bottom = insets.getSystemWindowInsetBottom();
                    }
                    v.setPadding(left, top, right, bottom);
                    return insets;
                }
            });
            rootContainer.requestApplyInsets();
        }
    }

    private void setBars(int bgColor) {
        if (Build.VERSION.SDK_INT >= 21) {
            try {
                Window window = getWindow();
                window.addFlags(WindowManager.LayoutParams.FLAG_DRAWS_SYSTEM_BAR_BACKGROUNDS);
                window.setStatusBarColor(bgColor);
                window.setNavigationBarColor(bgColor);
            } catch (Exception ignored) {}
        }
    }

    @Override
    public void onBackPressed() {
        if (modalOpen && pageReady && webView != null) {
            webView.evaluateJavascript("if(window.closeTopModal) closeTopModal();", null);
            return;
        }
        super.onBackPressed();
    }

    @Override
    protected void onDestroy() {
        if (webView != null) {
            webView.removeJavascriptInterface("AndroidCalculator");
            webView.destroy();
        }
        super.onDestroy();
    }

    private final class CalculatorBridge {
        @JavascriptInterface
        public String getThemeColor() {
            return getSharedPreferences(PREFS, MODE_PRIVATE).getString(PREF_THEME, DEFAULT_THEME);
        }

        @JavascriptInterface
        public void saveThemeColor(String color) {
            if (color == null || !color.matches("#[0-9a-fA-F]{6}")) return;
            getSharedPreferences(PREFS, MODE_PRIVATE).edit().putString(PREF_THEME, color.toUpperCase()).apply();
        }

        @JavascriptInterface
        public boolean getHapticEnabled() {
            return getSharedPreferences(PREFS, MODE_PRIVATE).getBoolean(PREF_HAPTIC, true);
        }

        @JavascriptInterface
        public void setHapticEnabled(boolean enabled) {
            getSharedPreferences(PREFS, MODE_PRIVATE).edit().putBoolean(PREF_HAPTIC, enabled).apply();
        }

        @JavascriptInterface
        public void hapticTap() {
            if (!getSharedPreferences(PREFS, MODE_PRIVATE).getBoolean(PREF_HAPTIC, true)) return;
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    if (webView != null) {
                        webView.performHapticFeedback(
                                HapticFeedbackConstants.KEYBOARD_TAP,
                                HapticFeedbackConstants.FLAG_IGNORE_GLOBAL_SETTING);
                    }
                }
            });
        }

        @JavascriptInterface
        public void copyText(String text) {
            ClipboardManager clipboard = (ClipboardManager) getSystemService(CLIPBOARD_SERVICE);
            if (clipboard != null) {
                clipboard.setPrimaryClip(ClipData.newPlainText("Calculator", text == null ? "" : text));
            }
        }

        @JavascriptInterface
        public void setModalOpen(boolean open) {
            modalOpen = open;
        }

        @JavascriptInterface
        public void openRepository() {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    try {
                        startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(REPO_URL)));
                    } catch (Exception ignored) {
                        Toast.makeText(MainActivity.this, "No browser available.", Toast.LENGTH_SHORT).show();
                    }
                }
            });
        }
    }
}
