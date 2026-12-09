# Edit documents safely

1. Confirm the active connection, database, and collection. Use sample data until you are familiar with the workflow.
2. Before editing on public `main`, remove any projection and rerun the query. Select a full document and choose **Update**. In the development build, select the row, wait for the inspector to load the complete document, and choose **Edit**.
3. Preserve the original `_id`. Use [MongoDB Extended JSON](https://www.mongodb.com/docs/manual/reference/mongodb-extended-json/) for values such as `ObjectId` and BSON dates.
4. Review the entire replacement and save. Omitted fields can be removed because this operation replaces the document rather than applying a field-level patch.

## Development build: insert, duplicate, or delete one

- **Insert** opens an editor for a new document. Omit `_id` to let MongoDB generate it.
- **Duplicate** opens a new-document draft based on the selected document without its original `_id`.
- **Delete** acts on the selected document. Check the displayed target and `_id` before confirming. The client does not provide bulk deletion or an undo action.
