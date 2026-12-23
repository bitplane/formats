---
id: icdraw-icon
name: "ICDRAW icon"
also_known_as: []
kinds: ["icon or cursor"]
extensions: ["ibi", "ib3"]
mime_types: []
platforms: ["Atari Falcon"]
developers: []
first_released: "1994"
date_basis: "sourced"
registry_ids:
  just_solve: "ICDRAW icon"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["icdrawIcon"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# ICDRAW icon

ICDRAW icon is an icon format associated with the ICDRAW icon editor for the Atari Falcon computer.

There are two kinds: "single icon files" (.IBI), and "group icon files" (.IB3).

## How to recognise it

IBI files begin with ASCII "`ICBI`", and IB3 files begin with "`ICB3`".

Names other tools give it: `ICDRAW group icon bitmap`, `ICDRAW single icon bitmap`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: header ICB, 32 by 32 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)
- [ICDRAW](http://cd.textfiles.com/suzybatari1/falcon/icdraw14/)

## Documentation

None found yet.

## Samples

- <http://cd.textfiles.com/suzybatari1/falcon/> → [icdraw14/icons/](http://cd.textfiles.com/suzybatari1/falcon/icdraw14/icons/), [dbicons2/](http://cd.textfiles.com/suzybatari1/falcon/dbicons2/), [fbteams/](http://cd.textfiles.com/suzybatari1/falcon/fbteams/), etc.
- [dexvert samples: icdrawIcon](https://sembiance.com/fileFormatSamples/image/icdrawIcon/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/ICDRAW_icon>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ICDRAW_icon), CC0
- [recoil: `recoil.fu` line 14540](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14540)
