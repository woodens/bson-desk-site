# 导入与导出

文件导入导出已在[开发分支](https://github.com/woodens/bson-desk/tree/codex/core-usability-overhaul)提供。从源码构建并打开桌面程序，连接 MongoDB 后进入一个集合。

## 导入

1. 点击**导入**，核对连接和目标集合，选择 Extended JSON 数组或逐行 JSON 文件。
2. 检查文档总数和样本，选择跳过重复 `_id`、替换相同 `_id` 的文档或生成新 ObjectId。
3. 输入界面显示的确认短语，再开始导入。任务中止后，结果会区分已写入的文档和未确认的写入。

## 导出

点击**导出**，选择当前查询、选中文档或整个集合。按查询导出会覆盖所有匹配页并使用当前投影。可保存为 Extended JSON 数组或逐行 JSON 文件，字段包含或排除列表每行填写一个顶层字段名。取消导出会保留目标文件。

## 数据库工具

在集合工具栏打开**数据库工具**，也可从数据库或集合的右键菜单进入。需单独安装 [MongoDB Database Tools](https://www.mongodb.com/docs/database-tools/)，并确保可执行文件在 `PATH` 中。

- **`mongoimport` / `mongoexport`**：传输 CSV、逐行 Extended JSON 或 Extended JSON 数组。CSV 导入需要表头，导出时用逗号分隔字段名。
- **`mongodump`**：将单个集合或整个数据库备份为未压缩的 `.archive`。
- **`mongorestore`**：选定目标库，输入归档里的源库名，预检匹配的集合。默认保留现有集合，启用删除同名集合时需要输入不同的确认短语。

## 脚本文件

**转储脚本文件**将单个集合导出为可读的 `.js`。「仅结构」保留受支持的集合选项与索引；「结构和数据」同时导出文档。恢复时保留集合原名，写入运行时选定的数据库。

**运行脚本文件**需要 [MongoDB Shell](https://www.mongodb.com/docs/mongodb-shell/) 2.4 或更新版本。选择可信的 `.js`，预览时不会执行。核对目标后，可逐条确认顶层语句，也可连续运行。应用内预览上限为 1 MiB 和 10,000 条语句；更大的转储可直接通过 `mongosh` 运行。

脚本在本机无隔离执行，也可以自行切换数据库。取消脚本、导入或恢复时，已生效的写入不会回滚。
