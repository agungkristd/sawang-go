#!/bin/sh
# Build and sign tmp/boot-apk/SawangBoot.apk with the project-local JDK and Android tools.
# The signing key must stay the same: Android refuses to update an app signed with another one.
set -eu
ROOT="$(CDPATH= cd -- "$(dirname "$0")/../.." && pwd)"
SRC="$ROOT/scripts/stb/apk"
export JAVA_HOME="$ROOT/.toolchain/jdk/Contents/Home"
TOOLS="$ROOT/.toolchain/android/android-14"
ANDROID_JAR="$ROOT/.toolchain/android/android-4.4.2/android.jar"
KEYSTORE="$ROOT/tmp/boot-apk/sawang.keystore"
PASSWORD="$ROOT/tmp/boot-apk/keystore-password.txt"
OUT="$ROOT/.cache/apk"

rm -rf "$OUT"
mkdir -p "$OUT/classes"
"$TOOLS/aapt2" compile --dir "$SRC/res" -o "$OUT/res.zip"
"$TOOLS/aapt2" link -I "$ANDROID_JAR" --manifest "$SRC/AndroidManifest.xml" -o "$OUT/app.apk" "$OUT/res.zip"
"$JAVA_HOME/bin/javac" -nowarn -Xlint:-options -source 8 -target 8 -bootclasspath "$ANDROID_JAR" \
  -d "$OUT/classes" "$SRC"/src/com/sawang/boot/*.java
"$JAVA_HOME/bin/java" -cp "$TOOLS/lib/d8.jar" com.android.tools.r8.D8 --min-api 19 --lib "$ANDROID_JAR" \
  --output "$OUT" "$OUT"/classes/com/sawang/boot/*.class
(cd "$OUT" && zip -q app.apk classes.dex)
"$TOOLS/zipalign" -f 4 "$OUT/app.apk" "$OUT/aligned.apk"
"$JAVA_HOME/bin/java" -jar "$TOOLS/lib/apksigner.jar" sign --ks "$KEYSTORE" --ks-pass "file:$PASSWORD" \
  --min-sdk-version 19 --out "$ROOT/tmp/boot-apk/SawangBoot.apk" "$OUT/aligned.apk"
rm -f "$ROOT/tmp/boot-apk/SawangBoot.apk.idsig"
echo "built tmp/boot-apk/SawangBoot.apk"
