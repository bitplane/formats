---
id: apple-iigs-icon-archive
name: "Apple IIGS icon archive"
also_known_as: ["Finder icons file", "Finder.Icons"]
kinds: ["icon or cursor"]
extensions: []
mime_types: []
platforms: ["Apple IIGS"]
developers: ["Apple"]
first_released: "~1986"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["apple2Icons"]
opened_by: "open tool"
status: researched
needs: ["date", "versions", "samples"]
---

# Apple IIGS icon archive

Files with the small pictures that the Apple IIGS desktop, the Finder, shows for programs and documents. Each icon also has rules that say which files it belongs to.

## How to recognise it

On the Apple II the file type is `ICN` (CA in hexadecimal). The first four bytes are zero and the next two are `01 00`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| CiderPress II (open source, C#) | shows the icons in both sizes |
| deark | decodes the picture: marked experimental; "some colors here are just educated guesses" |
| unApple2Icons | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [CiderPress II: Finder icon notes](https://github.com/fadden/CiderPress2/blob/3134148daf0436b1197085fa4fe7f255beb2e9de/FileConv/Gfx/GSFinderIcon-notes.md), which names Apple's File Type Note $CA as its source

## Samples

- [dexvert samples: apple2Icons](https://sembiance.com/fileFormatSamples/image/apple2Icons/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From CiderPress II's notes. Numbers are little-endian. After a 26-byte header with the name of the file come the icons, each with:

- length of the entry (2 bytes); zero ends the list
- path of the program it belongs to (64), name of the files it is for, which may contain `*` (16), their type and extra type (2 each)
- a large and a small picture. Each has a type, a size in bytes, a height and a width (2 bytes each), then the pixels at 4 bits each and a mask of the same size. A row takes 1 + (width − 1) ÷ 2 bytes, rounded down

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [deark: `modules/misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c)
- [dexvert: `src/format/image/apple2Icons.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/apple2Icons.js)
- [CiderPress II: Finder icon notes](https://github.com/fadden/CiderPress2/blob/3134148daf0436b1197085fa4fe7f255beb2e9de/FileConv/Gfx/GSFinderIcon-notes.md)
