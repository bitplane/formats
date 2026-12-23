---
id: int95a
name: "INT95a"
also_known_as: []
kinds: ["raster"]
extensions: ["int"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "~1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "INT95a"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["int95a"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# INT95a

INT95a is a graphics format for the Atari line of computers.

## How to recognise it

`.int` files begin with ASCII "`INT95a`".

Names other tools give it: `Atari INT95a bitmap`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: int95a](https://sembiance.com/fileFormatSamples/image/int95a/)

## Original software

None found yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL: `INT95a`, the bytes per line, the number of lines, and two fixed bytes. Then come 4 colours for each of two pictures. The two pictures start at offset 18, one after the other, and are shown in turn.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/INT95a), CC0
- [recoil: `recoil.fu` line 17523](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L17523)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Atari INT95a bitmap)
