---
id: dct-crash-barrier
name: "DCT (Crash Barrier)"
also_known_as: []
kinds: ["raster"]
extensions: ["dct"]
mime_types: []
platforms: ["DOS"]
developers: ["Andy Green, Crash Barrier Ltd"]
first_released: "<=1991"
date_basis: "sourced"
registry_ids:
  just_solve: "DCT (Crash Barrier)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["specification", "samples", "reverse engineering"]
---

# DCT (Crash Barrier)

DCT is a lossy graphics format, and associated software for DOS, developed by Andy Green and Crash Barrier Ltd. As of v1.2 of the software, it is grayscale only, and gives the impression of being experimental.

Based on its name, maybe it uses [DCT compression](https://fileformats.archiveteam.org/wiki/DCT_compression).

## How to recognise it

DCT files created by DCT Coder 1.2 are observed to start with ASCII "`DcT1.2`", followed by `0x1a`.

## Versions and variants

Only the files of DCT Coder 1.2 are known.

## What opens it

`DDCT.EXE` of the DCT software (DOS) shows a file on a VGA screen. No other program was found.

The program's own decoder shows a picture on screen but cannot convert it (ArchiveTeam wiki).

## Documentation

- `REL1.TXT` (6 May 1991), inside [DCT1_2.ZIP](http://cd.textfiles.com/640swstudio/COMPRESS/DCT1_2.ZIP): what the programs do, with a table of file sizes. It doesn't give the layout

## Samples

None recorded yet.

## Original software

- [DCT software v1.2](http://cd.textfiles.com/640swstudio/COMPRESS/DCT1_2.ZIP); DOS; shareware; writes the format
- The ArchiveTeam wiki notes that the program is fussy about its input, and suggests trying a GIF87 picture of at most 320 by 200 pixels with a light background
- `EDCT.EXE` makes a `.dct` file from a GIF, and `DDCT.EXE` shows it. Colours become greys. The maker writes that the coding is his own

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- PNGCrushCS has a request for this format: [issue 545](https://github.com/Hawkynt/PNGCrushCS/issues/545)
- The ArchiveTeam wiki page is the only description found.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/DCT_(Crash_Barrier)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DCT_(Crash_Barrier)), CC0
- `REL1.TXT`, inside [DCT1_2.ZIP](http://cd.textfiles.com/640swstudio/COMPRESS/DCT1_2.ZIP)
