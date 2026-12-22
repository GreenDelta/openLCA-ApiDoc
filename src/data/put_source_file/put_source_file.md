# Upload a source file

Stores a file, e.g. a PDF document, in the file storage of the database and links
it to an existing [source](https://greendelta.github.io/olca-schema/classes/Source.html).
The name of the file is then available in the `externalFile` attribute of the
source. A file with the same name that is already stored for that source is
replaced. This method is not available when a server runs in read-only mode.

| JSON-RPC | REST | Parameters | Returns |
| -------- | ---- | ---------- | ------- |
| `data/put/source-file` | `POST data/put-source-file` | `source`, `file` | `"ok"` |

The parameters are passed as an object with the following fields; via REST, this
object is the request body:

| Field          | Value                                                                                          |
| -------------- | ---------------------------------------------------------------------------------------------- |
| `source`       | a [`Ref`](https://greendelta.github.io/olca-schema/classes/Ref.html) to an existing source     |
| `file.name`    | the name of the file, without a path                                                           |
| `file.content` | the Base64 encoded content of the file                                                         |

## Try it

You can edit and execute the example below. Just make sure an openLCA IPC
server is running on port `8080`:

```js,run
{{#include put_source_file.js}}
```

## Python IPC

In Python, the method returns `True` if the file was stored:

```py
{{#include put_source_file.py}}
```
