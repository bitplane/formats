---
id: dct-crash-barrier
name: "DCT (Crash Barrier)"
also_known_as: []
kinds: ["raster"]
extensions: ["dct"]
mime_types: []
platforms: ["DOS"]
developers: []
first_released: "<=1991"
date_basis: "sourced"
registry_ids:
  just_solve: "DCT (Crash Barrier)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: draft
needs: ["versions", "specification", "samples", "reverse engineering"]
---

# DCT (Crash Barrier)

DCT is a lossy graphics format, and associated software for DOS, developed by Andy Green and Crash Barrier Ltd. As of v1.2 of the software, it is grayscale only, and gives the impression of being experimental.

Based on its name, maybe it uses [DCT compression](https://fileformats.archiveteam.org/wiki/DCT_compression).

## How to recognise it

DCT files created by DCT Coder 1.2 are observed to start with ASCII "`DcT1.2`", followed by `0x1a`.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [DCT software v1.2](http://cd.textfiles.com/640swstudio/COMPRESS/DCT1_2.ZIP)

Ed. note: The decoder only displays a DCT image, with no option to convert it to another format. The software seems to be very picky about a number of things. To confirm that it does do something, test it with a GIF87 image no more than 320x200 pixels in size, with a light-colored background.

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

- DCT 1.2; DOS; shareware
- Where: DCT1_2.ZIP (DOS) at textfiles.com
- Best starting point available: a program that writes it

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- Other work: PNGCrushCS open issue #545 (DCT (Crash Barrier))

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/DCT_(Crash_Barrier)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DCT_(Crash_Barrier)), CC0
