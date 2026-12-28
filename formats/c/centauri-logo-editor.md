---
id: centauri-logo-editor
name: "Centauri Logo Editor"
also_known_as: ["CLE"]
kinds: ["raster"]
extensions: ["cle"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "~1990"
date_basis: "estimate, with a sourced limit of <=2020"
registry_ids:
  just_solve: "Centauri Logo Editor"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["centauriLogoEditor"]
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Centauri Logo Editor

A title picture for the Commodore 64 from the Centauri Logo Editor. It uses only four colours.

## How to recognise it

There is no signature. The file has exactly 8,194 bytes. The extension is `.cle`.

## Versions and variants

One version is known.

## What opens it

| Program | What it does |
|---|---|
| view64 | decodes the picture |
| RECOIL | decodes the picture: one size, 8,194 bytes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeCle`

### More links

- [Centauri Logo Editor v3.1+](https://csdb.dk/release/?id=87045) (the site refuses automated readers; not checked)

## Samples

- [dexvert samples: centauriLogoEditor](https://sembiance.com/fileFormatSamples/image/centauriLogoEditor/)

## Original software

- [Logo Editor 1.2](https://archive.org/details/d64_Logo-Editor_v1.2_19xx_Centauri) (Commodore 64, a disk without a date). It was not opened for this page.

## Related formats

- [Interlaced Logo Editor](../c/c64-interlaced-logo-editor.md): another format for titles

## Technical specification

From RECOIL's source. After the load address (2 bytes) come the pixels, 160 × 200 with 2 bits each. The four colours are the same for the whole picture and are stored in three bytes at offset 8,002.

## Open questions and notes

None recorded yet.

## Sources

- Date: [RECOIL news](https://recoil.sourceforge.net/news.html) (reads it since version 5.1.0, 8 September 2020); the first survey named <https://csdb.dk/release/?id=48462>, a site that refuses automated readers
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Centauri_Logo_Editor), CC0
- [dexvert: `src/format/image/centauriLogoEditor.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/centauriLogoEditor.js)
- [recoil: `recoil.fu` line 10575](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10575)
