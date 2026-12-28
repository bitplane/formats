---
id: accountpicture-ms
name: "Windows account picture"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["accountpicture-ms"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "specification"]
---

# Windows account picture

The picture of a user account in Windows 8, 10 and 11. The file holds the same picture twice, small and large.

## How to recognise it

No signature is known. The extension is `.accountpicture-ms`, but Windows Explorer hides it. The files lie in `Microsoft\Windows\AccountPictures` below the user's application data; in Windows 11 the last folder is `Account Pictures`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [accountpicture-ms-extractor](https://github.com/xan105/node-accountpicture-ms-extractor/tree/696f343b847fade7aacb62759af68b900b9e8c46) | free library for Node.js; takes out both pictures |
| [AccountPicConverter](https://github.com/Efreeto/AccountPicConverter/tree/dbfaa86df7f2dcfc61db86316fcad392b61f411b) | free; takes out both pictures from files that hold JPEG |

## Documentation

- [accountpicture-ms-extractor: README](https://github.com/xan105/node-accountpicture-ms-extractor/blob/696f343b847fade7aacb62759af68b900b9e8c46/README.md): the place of the files and the pictures in them
- [AccountPicConverter: README](https://github.com/Efreeto/AccountPicConverter/blob/dbfaa86df7f2dcfc61db86316fcad392b61f411b/README.md): the place of the files
- [AccountPicConverter: AccountPicConverter.cs](https://github.com/Efreeto/AccountPicConverter/blob/dbfaa86df7f2dcfc61db86316fcad392b61f411b/AccountPicConverter.cs): how the pictures are found

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [JPEG](../j/jpeg.md): one format of the pictures
- [PNG](../p/png.md): the other

## Technical specification

The small picture has 96 by 96 pixels, the large one mostly 448 by 448. Both are whole JPEG or PNG files. According to the author of the extractor, Microsoft has changed between the two formats over time, and the large picture once had the size of the picture that the user chose.

AccountPicConverter does not read the structure around the pictures. It looks for the text `JFIF` and starts six bytes before it.

## Open questions and notes

- Still to find out: the structure around the two pictures

## Sources

- Date: no source
- [accountpicture-ms-extractor: README](https://github.com/xan105/node-accountpicture-ms-extractor/blob/696f343b847fade7aacb62759af68b900b9e8c46/README.md)
- [AccountPicConverter: README](https://github.com/Efreeto/AccountPicConverter/blob/dbfaa86df7f2dcfc61db86316fcad392b61f411b/README.md)
- [AccountPicConverter: AccountPicConverter.cs](https://github.com/Efreeto/AccountPicConverter/blob/dbfaa86df7f2dcfc61db86316fcad392b61f411b/AccountPicConverter.cs)
