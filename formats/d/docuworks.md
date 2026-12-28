---
id: docuworks
name: "DocuWorks (XDW, XBD)"
also_known_as: ["Fuji Xerox DocuWorks", "DocuWorks binder"]
kinds: ["document, catalogue or container", "fax or scanned page"]
extensions: ["xdw", "xbd"]
mime_types: []
platforms: ["Windows"]
developers: ["Fuji Xerox", "FUJIFILM Business Innovation"]
first_released: ">=1996"
date_basis: "sourced limit: [Japanese Wikipedia on DocuWorks](https://ja.wikipedia.org/wiki/DocuWorks), first version of the program, December 1996"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "versions"]
---

# DocuWorks (XDW, XBD)

"Electronic paper" for offices, used most in Japan. A file holds pages that were printed or scanned into it, the notes and stamps that people put on them, and sometimes the original files too. A binder (`.xbd`) holds several documents.

## How to recognise it

A file starts with the byte `60`, then a length, then `82 01` and one byte for the generation. In the files that TrID was made from, `80 03 00 C0 13` follows. `C0 13` stands for a document; the free specification gives C014 for a binder.

## Versions and variants

| Generation byte | Trailer at the end |
|---|---|
| 7 | record `65` |
| 10 | record `68` |

## What opens it

| Program | What it does |
|---|---|
| ezpzfile-xdw | open source viewer and editor in the browser; also writes PDF |
| DocuWorks and DocuWorks Viewer Light (closed) | the original programs |

## Documentation

- [The XDW format](https://github.com/ezpzfile/ezpzfile-xdw/blob/dfd9896871185a0791ea1a62532fc53df9fe89df/docs/spec/XDW-FORMAT.md): a free specification, worked out from 43 public files and checked with DocuWorks Viewer Light 10
- [ezpzfile-xdw](https://github.com/ezpzfile/ezpzfile-xdw/blob/dfd9896871185a0791ea1a62532fc53df9fe89df/README.md): the program that goes with it
- [TrID, list of file types](https://mark0.net/soft-trid-deflist-x.html)

## Samples

None recorded yet.

## Original software

- [DocuWorks Viewer Light 10](https://archive.org/details/Fujifilm_DocuWorks_Viewer_Light_10), Fujifilm: the free viewer, for Windows

It was not opened for this page.

## Related formats

None known.

## Technical specification

From the free specification, not from the makers:

- The file is a chain of records: one byte for the kind, a length, then the value. Numbers in the fields are big-endian and as short as they can be. Other numbers, such as the length at the end of the trailer, are little-endian.
- `60` is the header, `61` a segment, `63` the properties, `64` an entry. Files with a password use `66` and `67`.
- Each save adds a segment and a new trailer at the end. The last trailer counts. The last four bytes of the file give the length of the trailer's value.
- Pages are drawn with EMF or WMF pictures, and photographs are JPEG. There is a small DIB picture of the page. Much of it is packed with the `-lh5-` method of LHA.
- Places and sizes are in units of 1/100 mm.

## Open questions and notes

- The program is of December 1996. Whether its first version wrote the same files was not checked.

## Sources

- Date: no source
- [The XDW format](https://github.com/ezpzfile/ezpzfile-xdw/blob/dfd9896871185a0791ea1a62532fc53df9fe89df/docs/spec/XDW-FORMAT.md)
- [ezpzfile-xdw](https://github.com/ezpzfile/ezpzfile-xdw/blob/dfd9896871185a0791ea1a62532fc53df9fe89df/README.md)
- [TrID, list of file types](https://mark0.net/soft-trid-deflist-x.html)
