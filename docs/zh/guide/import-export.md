# 导入与导出

文件导入导出已在[开发分支](https://github.com/woodens/bson-desk/tree/codex/core-usability-overhaul)提供。从源码构建并打开桌面程序，连接 MongoDB 后进入一个集合。

## 导入

1. 点击**导入**，核对连接和目标集合，选择 Extended JSON 数组或逐行 JSON 文件。
2. 检查文档总数和样本，选择跳过重复 `_id`、替换相同 `_id` 的文档或生成新 ObjectId。
3. 输入界面显示的确认短语，再开始导入。任务中止后，结果会区分已写入的文档和未确认的写入。

## 导出

点击**导出**，选择当前查询、选中文档或整个集合。按查询导出会覆盖所有匹配页并使用当前投影。可保存为 Extended JSON 数组或逐行 JSON 文件，字段包含或排除列表每行填写一个顶层字段名。取消导出会保留目标文件。

需要读写 CSV 时，可独立使用 MongoDB 的 [`mongoimport` 和 `mongoexport`](https://www.mongodb.com/docs/database-tools/)。需要保留索引和集合配置时，请使用专用备份工具。
