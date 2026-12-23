---
id: eri-lashade-entis
name: "ERI (Lashade Entis)"
also_known_as: []
kinds: ["raster"]
extensions: ["eri"]
mime_types: []
platforms: []
developers: []
first_released: "2000"
date_basis: "sourced"
registry_ids:
  just_solve: "ERI (Lashade Entis)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["eriLashadeEntis"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# ERI (Lashade Entis)

ERI, or Eri-chan, is a compressed raster graphics format developed by Lashade Entis. All known information about it is in Japanese.

## How to recognise it

More research needed. Files are observed to start with ASCII "`Entis`", followed by byte `0x1a`. ASCII "`Entis Rasterized Image`" appears at offset 16.

Names other tools give it: `ERI (Lashade Entis) raster graphics`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| GARbro (open source) | decodes the picture: handles the lossless and the DCT and LOT codings |
| XnView | needs a closed or Windows-only part |
| nconvertWine (run by dexvert, wine) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Oh!X 2001 Spring Special CD-ROM](https://archive.org/details/Nova_OhX2001Spring_Japan) → (.7z) → ...(Track 1).bin → ERI/... (or [at DiscMaster](https://discmaster.textfiles.com/browse/21461/Oh!X%202001%20Spring%20Special%20CD-ROM%20(Japan)%20(Track%201).bin/ERI)) - Has software for Windows, documentation, sample files
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)

## Documentation

None found yet.

## Samples

- [dexvert samples: eriLashadeEntis](https://sembiance.com/fileFormatSamples/image/eriLashadeEntis/)

## Original software

None recorded yet.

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
