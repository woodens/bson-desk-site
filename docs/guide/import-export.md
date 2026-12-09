# Import and export

File transfer is available on the [development branch](https://github.com/woodens/bson-desk/tree/codex/core-usability-overhaul). Build the desktop app, connect to MongoDB, and open a collection.

## Import

1. Click **Import**, check the connection and target collection, and choose an Extended JSON array or newline-delimited file.
2. Review the document count and sample. Choose whether to skip duplicate IDs, replace matching IDs, or generate new ObjectIds.
3. Type the confirmation phrase and start the import. If the job stops, check the result for completed writes and writes without a confirmed outcome.

## Export

Choose **Export** and select matching query results, the selected document, or the entire collection. A query export uses the current projection and includes every matching page. Choose an Extended JSON array or newline-delimited file. Optional field lists use one top-level field name per line. A canceled export leaves the destination file intact.

## Database Tools

Use the collection toolbar or the database or collection context menu. Install [MongoDB Database Tools](https://www.mongodb.com/docs/database-tools/) separately and make the executables available on your `PATH`.

- **`mongoimport` / `mongoexport`**: Transfer CSV, Extended JSON Lines, or Extended JSON arrays. CSV import expects a header row; CSV export takes a comma-separated field list.
- **`mongodump`**: Back up one collection or one database to an uncompressed `.archive`.
- **`mongorestore`**: Select the target database, enter the source database name in the archive, and preview the matching collections. Restore does not drop collections by default. If you enable dropping matching collections, the confirmation phrase changes.

## Script files

**Dump script file** produces a readable `.js` for one collection. Choose **Structure only** for supported collection options and indexes, or **Structure and data** to include documents. The script restores the original collection name in the database selected when running it.

Install [MongoDB Shell](https://www.mongodb.com/docs/mongodb-shell/) 2.4 or later for **Run script file**. Preview a trusted `.js` without executing it, confirm the target, then run it continuously or approve one top-level statement at a time. The in-app preview accepts up to 1 MiB and 10,000 statements. Larger exports can be run in `mongosh` directly.

Scripts execute locally without isolation and can change databases. Canceling a script, import, or restore does not undo writes already applied.
