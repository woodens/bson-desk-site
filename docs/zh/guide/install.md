# 从源码构建

以下命令构建公开的 `main` 分支，版本早于首页截图里的工作台。目前没有预编译安装包，发布状态见[下载页](../download.md)。

## 环境准备

安装 Git、Go 1.23 或更新版，以及 Node.js 22.x（至少 22.12，含 npm）。Node.js 版本需满足客户端前端 Vite 8 的要求。按平台安装 [Wails v2](https://v2.wails.io/docs/gettingstarted/installation/) 依赖：

### macOS {#macos}

执行 `xcode-select --install` 安装 Xcode 命令行工具。

### Windows {#windows}

确认已安装 Microsoft Edge WebView2 Runtime。标准构建生成可执行文件，不是安装程序。

### Linux {#linux}

安装 C 构建工具链及 GTK 3、WebKitGTK 开发包。运行 `wails doctor` 检查发行版需要的依赖。如果系统只提供 WebKitGTK 4.1，使用 `wails build -tags webkit2_41`。

## 构建并运行

```sh
go install github.com/wailsapp/wails/v2/cmd/wails@v2.12.0
wails doctor
git clone https://github.com/woodens/bson-desk.git
cd bson-desk
wails build
```

若找不到 `wails`，请将 Go 的可执行文件目录加入 `PATH`：优先使用 `go env GOBIN` 的输出；未设置时使用 `go env GOPATH` 下的 `bin` 目录。

要试用新版工作台和文件导入导出，请在构建前切换到 `codex/core-usability-overhaul` 分支。

打开 `build/bin/` 中的产物：macOS 打开 `.app`，Windows 运行 `.exe`，Linux 运行生成的可执行文件。开发时可用 `wails dev` 代替 `wails build` 启动热更新。

下一步：[连接 MongoDB](./connections.md)。
