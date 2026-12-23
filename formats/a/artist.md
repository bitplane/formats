---
id: artist
name: "Artist (David Eaton)"
also_known_as: []
kinds: ["raster"]
extensions: ["art"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: ["David Eaton"]
first_released: "?1984"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Artist (David Eaton)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["artistByEaton"]
opened_by: "open tool"
status: researched
needs: ["date", "versions", "samples"]
---

# Artist (David Eaton)

Artist (David Eaton) is a graphics format for the Atari line of computers.

## How to recognise it

The file is always 3,206 bytes long and its first byte is 7. The extension is `.art`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: one fixed size of 3,206 bytes with five colours in front |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeAtari8Artist`

## Samples

- [dexvert samples: artistByEaton](https://sembiance.com/fileFormatSamples/image/artistByEaton/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source. The first byte is the number of the computer's screen mode, 7. The next five are the colours: four for drawing, of which one is not used in this mode, and the background. The picture follows from offset 6: 160 × 80 pixels in 4 colours, two bits per pixel, 40 bytes per row.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Artist_(David_Eaton)), CC0
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeAtari8Artist`
