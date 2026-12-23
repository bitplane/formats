---
id: multi-lace-editor
name: "Multi-Lace Editor"
also_known_as: []
kinds: ["raster"]
extensions: ["mle"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "1996"
date_basis: "sourced"
registry_ids:
  just_solve: "Multi-Lace Editor"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["mle"]
opened_by: "open tool"
status: researched
needs: []
---

# Multi-Lace Editor

Small pictures from Multi-Lace Editor, a drawing program for the Commodore 64 from 1996. Two pictures are shown in turn, one pixel apart, so that the eye sees more colours.

## How to recognise it

Files are 4,098 bytes long and have no signature. The extension is `.mle`.

## Versions and variants

Only one kind is known. The program that was found is version 1.1.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. RECOIL's source is the only description.

## Samples

- [dexvert samples: mle](https://sembiance.com/fileFormatSamples/image/mle/)

## Original software

- [Multi-Lace Editor 1.1](https://csdb.dk/release/?id=30871) on CSDb. The site does not allow automatic visits, so the link was not checked.

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source. Two bytes with the address in memory, then two sets of 256 characters, 2,048 bytes each. Each set makes one picture of 320×56 pixels: the characters 0 to 255 in rows of 40. Every pixel has two bits and one of four fixed colours.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Multi-Lace_Editor>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Multi-Lace_Editor), CC0
- [recoil: `recoil.fu` line 11113](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11113)
