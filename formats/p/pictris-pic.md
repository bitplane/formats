---
id: pictris-pic
name: "PICTRIS PIC"
also_known_as: []
kinds: ["raster"]
extensions: ["pic"]
mime_types: []
platforms: ["DOS"]
developers: ["Kai Lemke"]
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: "PICTRIS PIC"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["pictrisPicture"]
opened_by: "open tool"
status: researched
needs: []
---

# PICTRIS PIC

PICTRIS PIC is a graphics format associated with the DOS video game PICTRIS, by Kai Lemke. "PICTRIS" is derived from "PICTure-tetRIS".

## How to recognise it

Files start with ASCII "`$PICTURE FOR PICTRIS (c) by Kai Lemke`".

Names other tools give it: `Pictris Picture`.

## Versions and variants

Only one form is known.

## What opens it

| Program | What it does |
|---|---|
| wuimg | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- PICTRIS
  - v1.2: [CEUS Online](https://archive.org/details/ceus-online) → SPIELE/PICTRIS!.ZIP
  - v1.4: [PC Spiel CD-ROM October 1995](https://archive.org/details/PCS1095) → SHAREWAR/PICTRIS/PICTR14S.EXE

## Documentation

None found yet.

## Samples

- Included with the software.
- [dexvert samples: pictrisPicture](https://sembiance.com/fileFormatSamples/image/pictrisPicture/)

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Always 320x200 with 256 colours, not compressed. The pixels start at byte 0x25, right after the text, and the 768-byte palette at 0xFA25, with values from 0 to 63. From [wuimg: `src/auto.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/auto.c#L407).

What the ArchiveTeam wiki says:

### Disambiguation

Note that there are a number of other things named "Pictris".

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PICTRIS_PIC>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PICTRIS_PIC), CC0
- [wuimg: `src/auto.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/auto.c)
