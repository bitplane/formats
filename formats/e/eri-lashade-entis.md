---
id: eri-lashade-entis
name: "ERI (Lashade Entis)"
also_known_as: []
kinds: ["raster"]
extensions: ["eri"]
mime_types: []
platforms: ["Windows"]
developers: ["Lashade Entis"]
first_released: "2000"
date_basis: "sourced"
registry_ids:
  just_solve: "ERI (Lashade Entis)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["eriLashadeEntis"]
opened_by: "open tool"
status: researched
needs: ["specification"]
---

# ERI (Lashade Entis)

ERI, or Eri-chan, is a compressed picture format by Lashade Entis, used in Japanese games. It can keep every pixel exactly or give up some detail for smaller files. All the documents found about it are in Japanese.

## How to recognise it

Extension `.eri`; GARbro also lists `.emi`. Files begin with `Entis` and the byte `1A`, and have `Entis Rasterized Image` at offset 16.

Names other tools give it: `ERI (Lashade Entis) raster graphics`.

## Versions and variants

GARbro's source names two lossless kinds and three that lose detail (one with DCT, two with LOT, an overlapping transform). The same maker's MIO sound format has the same start.

## What opens it

| Program | What it does |
|---|---|
| GARbro | decodes the picture: lossless, DCT and LOT |
| XnView | needs a closed or Windows-only part |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro: `ImageERI.cs`](https://github.com/morkt/GARbro/blob/master/ArcFormats/Entis/ImageERI.cs), source code
- The CD-ROM of Oh!X, Spring 2001, has documents in Japanese (ArchiveTeam wiki)

## Samples

- [dexvert samples: eriLashadeEntis](https://sembiance.com/fileFormatSamples/image/eriLashadeEntis/)

## Original software

- [Oh!X 2001 Spring Special CD-ROM](https://archive.org/details/Nova_OhX2001Spring_Japan), archive.org: folder `ERI`, with Windows software, documentation and sample files
- [eri lashade entis files](https://discmaster.textfiles.com/browse/21461/Oh!X%202001%20Spring%20Special%20CD-ROM%20%28Japan%29%20%28Track%201%29.bin/ERI) on DiscMaster, from the ArchiveTeam wiki; not checked

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/ERI_(Lashade_Entis)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ERI_(Lashade_Entis)), CC0
- <https://raw.githubusercontent.com/morkt/GARbro/master/ArcFormats/Entis/ImageERI.cs>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 130
- [dexvert: `src/format/image/eriLashadeEntis.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/eriLashadeEntis.js)
