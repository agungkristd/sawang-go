package com.sawang.boot;

import android.accessibilityservice.AccessibilityService;
import android.content.Intent;
import android.os.FileObserver;
import android.os.Handler;
import android.util.Log;
import android.view.accessibility.AccessibilityEvent;
import android.view.accessibility.AccessibilityNodeInfo;
import java.io.File;
import java.io.IOException;
import java.util.List;

/**
 * Opens ADB the only way this firmware allows: by entering a code in the
 * settings app. The dialog stops ADB on the first three confirmations and
 * starts it on the fourth, so all four are always sent.
 *
 * Sawang asks for it by creating the file "open-adb" in this app's private
 * directory. "adb-opener" exists there while this service runs.
 */
public class AdbOpener extends AccessibilityService {
    private static final String TAG = "Sawang";
    private static final String SETTINGS = "net.sunniwell.settings";
    private static final String[] STEPS = {
        "mainButtonMore", "more_advanced_settings",
        "key8", "key0", "key0", "key3", "key8", "key8", "key2", "key8",
        "confirm", "confirm", "confirm", "confirm",
    };
    private static final long STEP_MS = 400;
    private static final int MAX_TRIES = 40; // about 16 seconds for a page to appear
    private static final int MAX_BACK = 5;

    private File request;
    private File ready;
    private FileObserver observer; // stops working when garbage collected
    private final Handler handler = new Handler();
    private int step = -1;
    private int tries;

    @Override
    protected void onServiceConnected() {
        request = new File(getFilesDir(), "open-adb");
        ready = new File(getFilesDir(), "adb-opener");
        request.delete(); // left from before a restart
        observer = new FileObserver(getFilesDir().getPath(), FileObserver.CLOSE_WRITE) {
            @Override
            public void onEvent(int event, String path) {
                if (request.getName().equals(path)) {
                    request.delete();
                    handler.post(start);
                }
            }
        };
        observer.startWatching();
        try {
            ready.createNewFile();
        } catch (IOException e) {
            Log.e(TAG, "adb opener cannot report that it runs", e);
        }
    }

    @Override
    public boolean onUnbind(Intent intent) {
        ready.delete();
        observer.stopWatching();
        handler.removeCallbacksAndMessages(null);
        return super.onUnbind(intent);
    }

    private final Runnable start = new Runnable() {
        @Override
        public void run() {
            if (step >= 0) {
                return;
            }
            step = 0;
            tries = 0;
            startActivity(new Intent()
                .setClassName(SETTINGS, SETTINGS + ".SWActivity")
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TASK));
            handler.postDelayed(next, STEP_MS);
        }
    };

    private final Runnable next = new Runnable() {
        @Override
        public void run() {
            if (step == STEPS.length) {
                Log.i(TAG, "adb code entered");
                leave(0);
            } else if (click(STEPS[step])) {
                step++;
                tries = 0;
                handler.postDelayed(this, STEP_MS);
            } else if (++tries < MAX_TRIES) {
                handler.postDelayed(this, STEP_MS);
            } else {
                Log.w(TAG, "adb code stopped at " + STEPS[step]);
                leave(0);
            }
        }
    };

    private boolean click(String id) {
        AccessibilityNodeInfo root = getRootInActiveWindow();
        if (root == null) {
            return false;
        }
        List<AccessibilityNodeInfo> nodes = root.findAccessibilityNodeInfosByViewId(SETTINGS + ":id/" + id);
        return !nodes.isEmpty() && nodes.get(0).performAction(AccessibilityNodeInfo.ACTION_CLICK);
    }

    /** Goes back until the settings app is gone, to show what was on screen before. */
    private void leave(final int count) {
        AccessibilityNodeInfo root = getRootInActiveWindow();
        if (count == MAX_BACK || root == null || !SETTINGS.contentEquals(root.getPackageName())) {
            step = -1;
            return;
        }
        performGlobalAction(GLOBAL_ACTION_BACK);
        handler.postDelayed(new Runnable() {
            @Override
            public void run() {
                leave(count + 1);
            }
        }, STEP_MS * 2);
    }

    @Override
    public void onAccessibilityEvent(AccessibilityEvent event) {}

    @Override
    public void onInterrupt() {}
}
