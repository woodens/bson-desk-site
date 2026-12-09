# Build and install

The commands below build the public `main` branch, which predates the workbench on the homepage. There are no prebuilt installers; see [Downloads](../download.md) for release status.

## Prerequisites

Install Git, Go 1.23 or later, and Node.js 22.12 or later on the 22.x line (with npm). The Node minimum here accounts for the client's Vite 8 frontend. Set up your platform for [Wails v2](https://v2.wails.io/docs/gettingstarted/installation/):

### macOS {#macos}

Install the Xcode Command Line Tools with `xcode-select --install`.

### Windows {#windows}

Make sure the Microsoft Edge WebView2 Runtime is installed. The output of a standard build is an executable, not an installer.

### Linux {#linux}

Install a C toolchain plus GTK 3 and WebKitGTK development packages. Use `wails doctor` to check the packages for your distro. If your distro only provides WebKitGTK 4.1, use `wails build -tags webkit2_41`.

## Build and launch

```sh
go install github.com/wailsapp/wails/v2/cmd/wails@v2.12.0
wails doctor
git clone https://github.com/woodens/bson-desk.git
cd bson-desk
wails build
```

If `wails` is not found, add your Go bin directory (`go env GOBIN`, or the `bin` directory under `go env GOPATH` when `GOBIN` is unset) to `PATH`.

To try the current workbench and file transfer, switch to `codex/core-usability-overhaul` before building.

Open the application or executable in `build/bin/`. On macOS, open the `.app` bundle; on Windows, run the `.exe`; on Linux, run the built executable. For development with hot reload, use `wails dev` instead of `wails build`.

Next: [connect to MongoDB](./connections.md).
