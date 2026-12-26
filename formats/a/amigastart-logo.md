---
id: amigastart-logo
name: "AmigaStart logo"
also_known_as: ["AS", "AmigaStart95", "AmigaStart 95.5"]
kinds: ["raster"]
extensions: ["as", "org"]
mime_types: []
platforms: ["Amiga"]
developers: ["Ian J. Einman"]
first_released: "1995"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# AmigaStart logo

Logos for AmigaStart, a small Amiga program that shows a picture and facts about the machine while it starts, as workstations did. They are ordinary [ILBM](../i/ilbm.md) pictures with an ending of their own.

## How to recognise it

An IFF file: `FORM` at the start and `ILBM` at offset 8, like any other ILBM picture. The program looks for its logos in the folder `S:Plus` and wants the ending `.as`.

By Konvertor's list, `.org` belongs to version 95.5 and `.as` to the program in general.

## Versions and variants

| Version of the program | What changed for the logo |
|---|---|
| 95.5 | the first one |
| 95.6 | support for the AGA chips, which can show 256 colours |
| 95.8 | the logo may be 390 lines high; other screen modes, such as those of graphics cards |

This is from the history in the guide.

## What opens it

| Program | What it does |
|---|---|
| AmigaStart (Amiga) | shows the logo while the machine starts |
| Any program that reads [ILBM](../i/ilbm.md), such as deark or RECOIL | should read the file; not tested. The guide tells people to load the logo into a paint program and change it |
| Konvertor (Windows, closed) | reads both kinds, by its own list |

## Documentation

- [AmigaStart 95.8](https://aminet.net/package/util/boot/AmigaStart95_8) at Aminet: the guide `AmigaStart.guide` in the package has the limits for a logo
- The layout is that of [ILBM](../i/ilbm.md)
- [Konvertor's list](https://www.logipole.com/formats-g-en.htm), which names both formats

## Samples

- [AmigaStart 95.8](https://aminet.net/package/util/boot/AmigaStart95_8): six logos in the folder `s/plus` of the package, listed below

## Original software

- [AmigaStart 95.8](https://aminet.net/package/util/boot/AmigaStart95_8) (1995) at Aminet, freeware

## Related formats

None known.

## Technical specification

The package holds these logos, all of them ILBM pictures with the usual packing:

| File | Bytes | Pixels | Colours |
|---|---|---|---|
| `Default_16.as` | 88,170 | 620 x 400 | 16 |
| `Default_64.as` | 89,622 | 640 x 400 | 64 |
| `BlueMarble_16.as` | 69,128 | 720 x 560 | 16 |
| `CreativeMinds_Beige_16.as` | 66,446 | 720 x 560 | 16 |
| `CreativeMinds_Purple_16.as` | 50,166 | 720 x 560 | 16 |
| `Future_64.as` | 98,922 | 640 x 392 | 64 |

The guide gives these limits: a logo of at most 330 x 390 pixels, on a screen of 640 x 400 or more. The palette may have 16 colours, or 256 with the AGA chips. The modes HAM and EHB aren't allowed.

## Open questions and notes

- The package has no file with the ending `.org`, which Konvertor gives to version 95.5. It may be the same kind of picture

## Sources

- Date: the [readme of version 95.8](https://aminet.net/package/util/boot/AmigaStart95_8), which says 1995
- [Konvertor's list](https://www.logipole.com/formats-g-en.htm)
