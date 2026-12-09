# Connect to MongoDB

1. Select **New connection** or the `+` in the connection list.
2. Name the connection and enter a MongoDB URI without a password. For local development, try `mongodb://127.0.0.1:27017`.
3. If the server requires authentication, use the **Username**, **Password**, and **Authentication Database** fields. The authentication database is where the MongoDB user was created, not necessarily the database you want to view.
4. In public `main`, select **Save and connect**. In the development build, you can **Test**, **Save**, and then **Connect** from the connection list.
5. Expand a database in the object tree and choose a collection.

Both `mongodb://` and `mongodb+srv://` URI schemes are accepted. If a connection fails, verify the host, network access, account permissions, and authentication database. For a managed MongoDB service, also check its network allowlist and TLS requirements.

See [credentials and security](../security.md) for how each build handles passwords.
