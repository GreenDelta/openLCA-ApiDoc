const source = {
  "@type": "Source",
  "@id": "3f5b2a52-6a3b-4f0e-9d0c-5d1f6b0a7c11",
  "name": "Example source",
};
await call("data/put", source);

// btoa encodes the text as Base64
const v = await call("data/put/source-file", {
  "source": { "@type": "Source", "@id": source["@id"] },
  "file": { "name": "example.txt", "content": btoa("some content") },
});
console.log(v);
