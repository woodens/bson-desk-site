# Credentials and security

BSON Desk connects from your desktop to the MongoDB endpoint you configure. The website does not receive your connection details. Use a least-privilege MongoDB account, and prefer a read-only account when you only need to browse data.

## Password handling

- **Public `main`:** passwords are held in memory during the app session. This build does not use the operating system's credential store.
- **Development build:** saved passwords use the operating system's credential store. Connection metadata, such as names and endpoints, is saved separately in a local configuration file. On Linux, the credential store may require an available Secret Service session.

Use the password field rather than embedding a password in a URI. Do not put secrets in query strings, screenshots, or issue reports. If access to the credential store fails, check the OS store rather than moving the password into a configuration file.

## Reporting vulnerabilities

Follow the client [security policy](https://github.com/woodens/bson-desk/blob/main/SECURITY.md). Do not report vulnerabilities or include credentials in public issues. See also the [privacy notes](./privacy.md).
