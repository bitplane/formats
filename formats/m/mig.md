---
id: mig
name: "MIG"
also_known_as: []
kinds: ["raster"]
extensions: ["mig"]
mime_types: []
platforms: ["MSX2"]
developers: []
first_released: "?1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "MIG"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["mig"]
opened_by: "open tool"
status: researched
needs: ["date", "versions"]
---

# MIG

A packed picture format for MSX2 and MSX2+ computers.

## How to recognise it

Begins with `MSXMIG`. The extension is `.mig`.

Names other tools give it: `MSX compressed Image bitmap`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes pictures in screen modes 2, 3, 5 to 8, 10 and 12, also interlaced |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. RECOIL's source is the only description. TrID's list names a page at `www.louthrax.net/mgr/`, but that site is gone.

## Samples

- [dexvert samples: mig](https://sembiance.com/fileFormatSamples/image/mig/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source. Little-endian. After the signature come four bytes with the size of the rest of the file, and then packed data. The packing copies earlier pieces of the data (LZ77). Unpacked, the file is a list of blocks:

| First byte | Meaning |
|---|---|
| 0 | settings for the video chip |
| 1 | colours |
| 2 | pixels |

The settings of the video chip tell which screen mode the picture uses.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MIG), CC0
- [recoil: `recoil.fu` line 8529](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L8529)
