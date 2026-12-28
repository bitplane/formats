---
id: husqvarna-hus-embroidery
name: "Husqvarna HUS embroidery"
also_known_as: []
kinds: ["vector"]
extensions: ["hus"]
mime_types: []
platforms: ["Windows"]
developers: ["Husqvarna Viking"]
first_released: "~1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "HUS"
  pronom: ["fmt/2000"]
  wikidata: []
  loc: []
  dexvert: ["husqvarnaViking"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Husqvarna HUS embroidery

HUS holds a design for embroidery machines by Husqvarna Viking, a Swedish maker of sewing machines. It lists the stitches one by one. It was used in the 1990s and then replaced by VIP.

## How to recognise it

| First bytes | Kind | Source |
|---|---|---|
| `5B AF C8 00` | Husqvarna Viking | TrID (8 files) |
| `5B FF C8 00` | variant | TrID (4 files) |
| `5D FC C8 00` | Designer I (HUS3) | TrID (317 files) |

## Versions and variants

PRONOM: fmt/2000 (from dexvert).

## What opens it

| Program | What it does |
|---|---|
| [pyembroidery](https://github.com/EmbroidePy/pyembroidery) (Python) | reads the stitches and can draw them |
| Konvertor | used by dexvert |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ArchiveTeam wiki: HUS](http://fileformats.archiveteam.org/wiki/HUS)
- [Embroidery formats](https://preservation.tylerthorsted.com/2023/12/01/embroidery-formats/) (address from TrID; not opened)

## Samples

- [dexvert samples: husqvarnaViking](https://sembiance.com/fileFormatSamples/image/husqvarnaViking/)
- The disc of the [Professional Embroidery System 5](https://archive.org/details/husqvarna-viking-professional-embroidery-system-5-1998) has `.hus` files, for example `ROSEBUD.HUS` (4,050 bytes), in `Husqpro/Design/HUS1` and `Husqpro/Convert/Convert1`

## Original software

- [Husqvarna Viking Professional Embroidery System 5](https://archive.org/details/husqvarna-viking-professional-embroidery-system-5-1998), Windows 95, 98 and NT, 1998 (disc image)
- [Husqvarna Embroidery System 1.31](https://archive.org/details/husq2.144), images of three diskettes

None of them was opened for this page.

## Related formats

- [Brother / Embrid PES](../b/brother-embrid-pes.md) and [Tajima DST embroidery](../t/tajima-dst-embroidery.md): embroidery formats of other makers
- [VIP embroidery](../v/vip-embroidery.md): the format after it

## Technical specification

From pyembroidery: little-endian. The signature, the numbers of stitches and colours, the size of the design, and three offsets. The colours are numbers from a fixed list. The commands, the x moves and the y moves are kept apart, and each part is packed. How is described under [VIP](../v/vip-embroidery.md#packing), which uses the same packing.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- <https://github.com/EmbroidePy/pyembroidery>
- [dexvert: `src/format/image/husqvarnaViking.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/husqvarnaViking.js)
- [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/HUS)
- [pyembroidery: HusReader.py](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/HusReader.py)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Husqvarna Viking embroidery format)
