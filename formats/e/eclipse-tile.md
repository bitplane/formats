---
id: eclipse-tile
name: "Eclipse TILE"
also_known_as: []
kinds: ["raster"]
extensions: ["tile"]
mime_types: []
platforms: []
developers: []
first_released: "?1993"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Eclipse TILE"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["eclipseTILE"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# Eclipse TILE

Eclipse TILE is a raster graphics format associated with Eclipse, an image editing program.

Eclipse was developed by various companies, include Full Color Computing, and Alias Research. There were versions for Windows, and SGI workstations.

More research is needed to understand the purpose of .tile format, its relationship to other Eclipse formats, and whether the Windows and SGI formats are the same.

## How to recognise it

At least some .tile files start with bytes `0x07 0x28`, and have ASCII "`Eclipse`" at offset 16.

Names other tools give it: `Eclipse TILE bitmap`, `Eclipse :tile:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture: tiled pictures; dexvert notes XnView recognises them but does not convert them correctly |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [XnView](https://fileformats.archiveteam.org/wiki/XnView) claims to support "Eclipse .tile" format, but confirmation is needed.

## Documentation

### More links

- [Alias Eclipse](https://en.wikipedia.org/wiki/Alias_Eclipse)

## Samples

- [Hot Mix 5](https://archive.org/details/hot-mix-5) (SGI-specific format, probably an [EFS](https://fileformats.archiveteam.org/wiki/EFS) image) → demos/Publishing/Alias/dist/.../*.tile
- [dexvert samples: eclipseTILE](https://sembiance.com/fileFormatSamples/image/eclipseTILE/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Eclipse_TILE), CC0
- [wuimg: `src/lib/eclipse.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/eclipse.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 133
