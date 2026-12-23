---
id: petscii-screen-dump
name: "PETSCII screen dump"
also_known_as: []
kinds: ["text or character art"]
extensions: ["seq", "c"]
mime_types: []
platforms: ["Commodore 8-bit"]
developers: ["Commodore"]
first_released: "1977"
date_basis: "sourced limit: the year the computer came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["petsciiSeq"]
opened_by: "open tool"
status: researched
needs: ["specification"]
---

# PETSCII screen dump

Text pictures made with PETSCII, the character set of Commodore's 8-bit computers. A `.seq` file is the stream of characters and control codes that draws the picture.

## How to recognise it

There is no signature, and dexvert says even the extension is unreliable.

## Versions and variants

No versions are recorded.

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | converts `.seq` files; can't tell whether a file really is one |
| dexvert | identifies only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://en.wikipedia.org/wiki/Commodore_PET>

## Samples

- [dexvert samples: petsciiSeq](https://sembiance.com/fileFormatSamples/image/petsciiSeq/)

## Original software

None recorded yet.

## Related formats

- [ANSI Art](../a/ansi-art.md): the same idea with PC characters

## Technical specification

Not written yet.

## Open questions and notes

- The date is that of the Commodore PET, the first computer with these characters, not of a file format.

## Sources

- Date: <https://en.wikipedia.org/wiki/Commodore_PET>
- [dexvert: `src/format/image/petsciiSeq.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/petsciiSeq.js)
