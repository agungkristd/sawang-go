package com.sawang.boot;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.util.Log;
import java.io.IOException;

/** Starts Sawang after the device boots. */
public class BootReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context context, Intent intent) {
        try {
            Runtime.getRuntime().exec("/system/bin/sh /data/local/tmp/sawang-boot.sh");
        } catch (IOException e) {
            Log.e("Sawang", "boot script did not start", e);
        }
    }
}
