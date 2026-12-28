---
id: zx-spectrum-specscii
name: "ZX Spectrum SpecSCII"
also_known_as: []
kinds: ["text or character art"]
extensions: ["zxs"]
mime_types: []
platforms: ["ZX Spectrum"]
developers: []
first_released: "~2008"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# ZX Spectrum SpecSCII

A picture made of characters for the ZX Spectrum. Nothing was found about the program behind it.

## How to recognise it

The text `ZX_SSCII` at the start. The size is always 2452 bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [RECOIL's `recoil.fu`, line 6868](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6868): a reader

## Samples

None recorded yet.

## Original software

None found.
Not found. The titles of archive.org were searched for the name. No site of the maker is known.

## Related formats

- [ZX Spectrum screen](../s/scr-zx-spectrum.md)
- [SpecSCII text stream](../s/specscii-text-stream.md): a different format with the same name; it is the text that BASIC's `PRINT` shows, with its colour codes

## Technical specification

The file has the shapes of 112 characters from 12 on, eight bytes each. The number of the character for each of the 32x24 places starts at 908, and the colours at 1676. Both go down the columns. From [RECOIL's `recoil.fu`, line 6868](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6868).

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 6868](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6868)
