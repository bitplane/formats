---
id: scanit-sid
name: "ScanIt document (SID)"
also_known_as: []
kinds: ["raster", "document, catalogue or container"]
extensions: ["sid"]
mime_types: []
platforms: ["Windows"]
developers: ["AmsterCHEM"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples"]
---

# ScanIt document (SID)

The documents of ScanIt, a free Windows program by Jasper van Baten that reads numbers off a scanned graph. The file keeps the picture of the graph and the data that belong to it.

## How to recognise it

Since version 1.04 the file is a ZIP archive with `image.png` and `data.xml`. The extension `.sid` is also that of [MrSID](../m/mrsid.md).

## Versions and variants

Files made before version 1.04 have another form, which later versions still read. Version 1.03 and older cannot read the new form. From version 1.05 the program also opens such a file when it is named `.zip`.

## What opens it

| Program | What it does |
|---|---|
| [ScanIt](http://www.amsterchem.com/scanit.html) | the maker's program, free, for Windows |
| any ZIP program | takes out the picture and the XML file of version 1.04 and later |

## Documentation

- [ScanIt](http://www.amsterchem.com/scanit.html), AmsterCHEM: the contents and the changes of each version

## Samples

None recorded yet.

## Original software

- [ScanIt](http://www.amsterchem.com/scanit.html), free, from the maker

## Related formats

- [MrSID](../m/mrsid.md): other format with the same extension

## Technical specification

`image.png` is the graph as a PNG picture. `data.xml` holds the data; its elements are not described on the maker's page. The form before version 1.04 is not described.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [ScanIt](http://www.amsterchem.com/scanit.html)
