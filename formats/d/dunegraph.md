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
status: researched
needs: []
---

# DuneGraph

DuneGraph is a graphics program for the Atari ST line of computers. `.dc1` files are compressed `.dg1` files.

## How to recognise it

`.dc1` files begin with ASCII "`DGC`".

`.dg1` files begin with ASCII "`DGU`".

Names other tools give it: `DuneGraph Compressed bitmap`, `DuneGraph Compressed bitma`, `DuneGraph Uncompressed bitmap`.

## Versions and variants

| Extension | Signature | Packing | Source |
|---|---|---|---|
| `.dg1` | `DGU` and `01` | none | AtariForumWiki |
| `.dc1` | `DGC` and `00` | none | AtariForumWiki |
| `.dc1` | `DGC` and `01`, `02` or `03` | runs of 1, 2 or 4 bytes | AtariForumWiki |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: `.dg1`, and `.dc1` with all packing methods; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [AtariForumWiki: DuneGraph file format](https://temlib.org/AtariForumWiki/index.php/DuneGraph_file_format)

## Samples

- [dexvert samples: duneGraph](https://sembiance.com/fileFormatSamples/image/duneGraph/)

## Original software

- [DuneGraph 0.20](http://no-fragments.atari.org/no_fragments_04/archive/work/gfx/duneg020.zip) and [0.33](http://no-fragments.atari.org/no_fragments_04/archive/work/gfx/duneg033.zip), Atari Falcon; also [here](https://dhs.nu/files.php?t=single&ID=19)

## Related formats

None recorded yet.

## Technical specification

Big-endian. A 4-byte signature, width (320) and height (200). In `.dc1` files 2 more bytes (`00 FF`) follow. Then 256 Falcon palette entries of 4 bytes and the picture in 8 bitplanes, 64,000 bytes.

Packed files give the length of the packed data in 4 bytes, then pairs of a repeat count less one and a value of 1, 2 or 4 bytes. The bitplanes are stored one after the other instead of mixed.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/DuneGraph>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DuneGraph), CC0
- [recoil: `recoil.fu` line 14690](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14690)
- [AtariForumWiki: DuneGraph](https://temlib.org/AtariForumWiki/index.php/DuneGraph_file_format)
