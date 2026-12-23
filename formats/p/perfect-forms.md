---
id: perfect-forms
name: "Perfect Forms"
also_known_as: []
kinds: ["vector"]
extensions: ["frm"]
mime_types: []
platforms: ["DOS"]
developers: ["Expert Software"]
first_released: "1990"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["perfectForms"]
opened_by: "AI-written decoder only"
status: researched
needs: ["reverse engineering"]
---

# Perfect Forms

A business form drawn with Perfect Forms, a cheap DOS program from Expert Software. The page is made of text characters and boxes, not pixels.

## How to recognise it

From TrID: version 1.0 files have three zeros at offset 3 and then `FRM`. Version 3.0 files begin `56 00` and have `M` at offset 4.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1.0 | 1990 | 127-byte header and a plain page of characters | [WinWorld](https://winworldpc.com/product/expert-perfect-forms/10); TrID; dexvert |
| 3.0 | not found | smaller header, run-length coding | TrID; dexvert |

## What opens it

| Program | What it does |
|---|---|
| vibe2svg (AI-written decoder in dexvert) | decodes the picture: two kinds of file; layout worked out from samples; its notes say the page is drawn for every sample but some bytes are not understood |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [dexvert's notes on the layout](https://github.com/Sembiance/dexvert/blob/master/bin/vibe2svg/perfectForms/perfectForms.txt), written by AI from sample files

## Samples

- [dexvert samples: perfectForms](https://sembiance.com/fileFormatSamples/image/perfectForms/)

## Original software

- [Expert Perfect Forms 1.0](https://winworldpc.com/product/expert-perfect-forms/10), DOS, 1990

## Related formats

None recorded yet.

## Technical specification

This comes from AI-written notes based on samples, with no other source to check it against. The page is a grid of characters from the IBM PC character set (code page 437). In the newer kind the header gives the number of rows, halved, and of columns, then a title and settings; in the page data, `08` is followed by a character and a repeat count.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://winworldpc.com/product/expert-perfect-forms/10>
- [dexvert: `bin/vibe2svg/perfectForms/perfectForms.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2svg/perfectForms/perfectForms.txt)
- <https://winworldpc.com/product/expert-perfect-forms/10>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Perfect Forms Form)
