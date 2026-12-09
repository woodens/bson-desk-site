# Browse and query

Open a collection to see its document grid. Select a row and use **Tree** or **JSON** to examine nested fields and types.

## Query a collection

Public `main` has a **Query** tab. In the development build, use the filter bar in **Documents** and expand **Advanced** for sort, projection, and skip.

| Field | Example | Result |
| --- | --- | --- |
| Filter | `{"status":"active"}` | Match documents whose `status` is `active`. |
| Sort | `{"score":-1,"_id":1}` | Sort by score descending, with `_id` as a tie-breaker. |
| Projection | `{"name":1,"score":1}` | Return `name`, `score`, and the default `_id` field. |
| Skip / limit | `0` / `100` | Return the first 100 matching rows. |

Run the query. Use `{}` for an empty filter and [MongoDB Extended JSON](https://www.mongodb.com/docs/manual/reference/mongodb-extended-json/) for BSON values such as `{"$oid":"507f1f77bcf86cd799439011"}`.

## Development build: history and indexes

Use **History** to restore or rerun a recent successful query, or clear the history. **Indexes** shows actual collection index metadata and does not modify indexes. For a projected query, keep `_id` in the results so that the inspector can retrieve the full document.
