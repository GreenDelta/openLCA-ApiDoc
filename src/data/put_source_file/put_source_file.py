import uuid

import olca_ipc as ipc
import olca_schema as o

client = ipc.Client()

# the source must exist in the database
source = o.Source(id=str(uuid.uuid4()), name="Example report")
client.put(source)

# read the file and link it to the source
file = ipc.FileData.from_file("path/to/report.pdf")
if client.put_source_file(source, file):
    print("the file was stored in the database")
