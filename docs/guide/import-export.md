# Import and export

File transfer is available on the [development branch](https://github.com/woodens/bson-desk/tree/codex/core-usability-overhaul). Build the desktop app, connect to MongoDB, and open a collection.

## Import

1. Click **Import**, check the connection and target collection, and choose an Extended JSON array or newline-delimited file.
2. Review the document count and sample. Choose whether to skip duplicate IDs, replace matching IDs, or generate new ObjectIds.
3. Type the confirmation phrase and start the import. If the job stops, check the result for completed writes and writes without a confirmed outcome.

## Export

Choose **Export** and select matching query results, the selected document, or the entire collection. A query export uses the current projection and includes every matching page. Choose an Extended JSON array or newline-delimited file. Optional field lists use one top-level field name per line. A canceled export leaves the destination file intact.

For CSV transfer, use MongoDB's standalone [`mongoimport` and `mongoexport`](https://www.mongodb.com/docs/database-tools/). Use a dedicated backup tool to preserve indexes and collection settings.
