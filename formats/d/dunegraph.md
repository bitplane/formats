---
id: dunegraph
name: "DuneGraph"
also_known_as: []
kinds: ["raster"]
extensions: ["dc1", "dg1"]
mime_types: []
platforms: ["Atari Falcon"]
developers: []
first_released: "1994"
date_basis: "sourced"
registry_ids:
  just_solve: "DuneGraph"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["duneGraph"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# DuneGraph

DuneGraph is a graphics program for the Atari ST line of computers. `.dc1` files are compressed `.dg1` files.

## How to recognise it

`.dc1` files begin with ASCII "`DGC`".

`.dg1` files begin with ASCII "`DGU`".

Names other tools give it: `DuneGraph Compressed bitmap`, `DuneGraph Compressed bitma`, `DuneGraph Uncompressed bitmap`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: plain .dg1 and packed .dc1 with three packing methods |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)

## Documentation

### More links

- [DuneGraph v0.20](http://no-fragments.atari.org/no_fragments_04/archive/work/gfx/duneg020.zip)
- [DuneGraph v0.33](http://no-fragments.atari.org/no_fragments_04/archive/work/gfx/duneg033.zip)
- [DuneGraph v0.33 (alternate)](https://dhs.nu/files.php?t=single&ID=19)

## Samples

- [dexvert samples: duneGraph](https://sembiance.com/fileFormatSamples/image/duneGraph/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/DuneGraph>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DuneGraph), CC0
- [recoil: `recoil.fu` line 14690](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14690)
