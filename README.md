# Tasks

Needs Node.js, Rust, and the Tauri prerequisites for your system.

First, once:

    npm install
    npm run tauri icon icon.svg

Linux (run on Linux), output: src-tauri/target/release/tasks

    npm run tauri build -- --no-bundle

Windows (run on Windows), output: src-tauri\target\release\tasks.exe

    npm run tauri build -- --no-bundle

Android (needs Android Studio, SDK and NDK). The debug APK installs without signing setup:

    npm run tauri android init
    npm run tauri android build -- --apk --debug
