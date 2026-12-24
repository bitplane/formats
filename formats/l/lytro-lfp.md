---
id: lytro-lfp
name: "Lytro LFP"
also_known_as: []
kinds: ["camera raw"]
extensions: ["lfp", "lfr"]
mime_types: []
platforms: []
developers: ["Lytro"]
first_released: "2012"
date_basis: "sourced limit: the year of the camera"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Lytro LFP

Pictures from Lytro's light field cameras. The focus can be changed after the picture is taken. The same kind of file holds raw pictures from the camera, sets of finished pictures with different focus, and depth maps. Lytro closed in 2018.

## How to recognise it

Begins with `89 4C 46 50 0D 0A 1A 0A` (`LFP` after the first byte). The extensions are `.lfp` and `.lfr`.

Names other tools give it: `Lytro Light Field Picture web format`, `Lytro Raw image`, `Lytro image Stack info`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Lytro software, version 1 | 2012 | Sets of JPEG pictures and a 20×20 depth map | [LYTRO meltdown](http://optics.miloush.net/lytro/TheFileFormat.aspx), [lfptools](https://github.com/nrpatel/lfptools) |
| Lytro software, version 2 | December 2012 | Sets of pictures as H.264 video, a 330×330 depth map, and a separate depth file | [lfptools](https://github.com/nrpatel/lfptools/blob/1204b0c840d6b96c4d600d3ce747efb926f70d46/README_V2) |

## What opens it

| Program | What it does |
|---|---|
| Lytro Desktop | Lytro's own program |
| [lfptools](https://github.com/nrpatel/lfptools) (C) | splits a file into JPEG, JSON and text files |
| [dbrant/imageformats](https://github.com/dbrant/imageformats) | reads raw pictures and focus sets |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [LYTRO meltdown: the file format](http://optics.miloush.net/lytro/TheFileFormat.aspx): a detailed description by an outsider
- [lfptools README](https://github.com/nrpatel/lfptools), and [its notes on version 2](https://github.com/nrpatel/lfptools/blob/1204b0c840d6b96c4d600d3ce747efb926f70d46/README_V2)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

A file is a row of components, big-endian:

| Size | Meaning |
|---|---|
| 8 | `89`, `LF`, a letter, `0D 0A 1A 0A` |
| 4 | version |
| 4 | length of the data |
| 80 | name: `sha1-` and a checksum, then zeros |
| | data, then zeros as filling |

The letter is `P` for the start of the file, `M` for the main description and `C` for everything else. The descriptions are JSON text, and point to other parts by name. The raw picture of the first camera is 3280×3280 pixels of 12 bits, with two pixels packed in three bytes.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Lytro>
- <https://github.com/nrpatel/lfptools>
- <https://raw.githubusercontent.com/dbrant/imageformats/768bce3dd427587327acb04690f4fe2c331df5aa/README.md>
- <http://optics.miloush.net/lytro/TheFileFormat.aspx>
- <https://github.com/nrpatel/lfptools/blob/1204b0c840d6b96c4d600d3ce747efb926f70d46/README_V2>
- [TrID definitions](https://mark0.net/soft-trid-deflist.html)
