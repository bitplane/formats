---
id: cybook-t2b
name: "Cybook thumbnail (T2B)"
also_known_as: ["CyBook Thumbnail Image"]
kinds: ["raster"]
extensions: ["t2b"]
mime_types: []
platforms: ["Cybook"]
developers: ["Bookeen"]
first_released: "<=2009"
date_basis: "sourced limit: the copyright line in calibre's source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "samples", "second reader"]
---

# Cybook thumbnail (T2B)

Small pictures of book covers on the Cybook, an e-book reader by Bookeen. They have 96 by 144 pixels and four shades of grey. The library program calibre can write them.

## How to recognise it

There is no header and no signature. The size is always 3456 bytes, worked out from the size of the picture. The extension is `.t2b`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [calibre](https://github.com/kovidgoyal/calibre/blob/16443907b55b7c0234626fcbdbe88434ccd53919/src/calibre/devices/cybook/t2b.py) | writes the file; cannot read it |

No reader other than the device itself was found.

## Documentation

- [calibre: `t2b.py`](https://github.com/kovidgoyal/calibre/blob/16443907b55b7c0234626fcbdbe88434ccd53919/src/calibre/devices/cybook/t2b.py): how the file is written

## Samples

None recorded yet.

## Original software

- [Cybook firmware](https://archive.org/details/cybook_fw), for the Cybook Gen3

## Related formats

None known.

## Technical specification

From calibre's source. The pixels stand row by row, two bits each, four in a byte, with the first pixel in the highest bits. 0 is the darkest and 3 the lightest. calibre makes 0 from grey values up to 64, 1 up to 128, 2 up to 192 and 3 from the rest.

## Open questions and notes

None recorded yet.

## Sources

- [calibre: `t2b.py`](https://github.com/kovidgoyal/calibre/blob/16443907b55b7c0234626fcbdbe88434ccd53919/src/calibre/devices/cybook/t2b.py)
- [Wikipedia: Bookeen](https://en.wikipedia.org/wiki/Bookeen): the maker of the Cybook
