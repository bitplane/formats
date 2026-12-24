---
id: nintendo-spot-ntfa
name: "Nintendo Spot picture (NTFA)"
also_known_as: ["NTFA0000"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Nintendo DS"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "documentation only"
status: researched
needs: ["file name ending", "developer", "date", "samples", "a program that opens it"]
---

# Nintendo Spot picture (NTFA)

Pictures for menus on the Nintendo DS. GBATEK writes that the "Nintendo Spot" series is said to use them for the whole menu.

## How to recognise it

After unpacking, the file has the text `NTFA0000` at offset 4. Most files are packed as a whole and start with the byte 0x10.

## Versions and variants

None recorded.

## What opens it

Nothing found.

## Documentation

- [GBATEK: DS Files, 2D Video](https://problemkaputt.de/gbatek-ds-files-2d-video.htm) by Martin Korth

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Nintendo DS textures (NSBTX)](../n/nintendo-ds-nsbtx.md): the usual textures of the console

## Technical specification

The whole file is packed with the LZSS method of the console. Only some very small files aren't packed. Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | perhaps the size of the head |
| 4 | 8 | `NTFA0000` |
| 12 | 2 | not 0: colour 0 is transparent |
| 14 | 2 | 3: 16 colours. 4: 256 colours |
| 16 | 2 | width |
| 18 | 2 | height |
| 20 | 4 | offset of the pixels |
| 24 | 4 | offset of the palette |

The colours have 2 bytes. Their number is the distance between the two offsets, divided by 2. The pixels are stored in rows and not in tiles.

## Open questions and notes

- GBATEK marks several fields with "maybe". A search of GitHub and the web found no second description.

## Sources

- Date: no source
- [GBATEK: DS Files, 2D Video](https://problemkaputt.de/gbatek-ds-files-2d-video.htm)
