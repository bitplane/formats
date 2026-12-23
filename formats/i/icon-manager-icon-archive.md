---
id: icon-manager-icon-archive
name: "Icon Manager icon archive"
also_known_as: []
kinds: ["icon or cursor"]
extensions: ["ica"]
mime_types: []
platforms: ["Windows"]
developers: ["Leonard A. Gray", "Impact Software"]
first_released: "1991"
date_basis: "sourced"
registry_ids:
  just_solve: "Icon Manager icon archive"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# Icon Manager icon archive

Icon Manager icon archive (.ica) is a format associated with Icon Manager, an application for Windows developed by Leonard A. Gray and Impact Software. It stores icon images, and associated metadata.

Icon Manager is mainly for Windows 3.x, though there is at least one beta version for Windows NT. It's not clear if Microangelo, the apparent successor to Icon Manager, supports the format (guessing no).

There are at least two versions of the format.

## How to recognise it

Older format files (made by v1.0-2.1) start with ASCII "`ICM`".

Newer format files (made by v3.1+) start with ASCII "`IC2`".

## Versions and variants

| Signature | Versions of Icon Manager | Source |
|---|---|---|
| `ICM` | 1.0 to 2.1 | ArchiveTeam wiki |
| `IC2` | 3.1 and later | ArchiveTeam wiki |

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture |
| Icon Manager | original program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

"ICM" format:
- [ICM21.ZIP](http://cd.textfiles.com/ccbwindows93/ICONPRGM/ICM21.ZIP) → *.IC_ → *.ICA
  - [WINTLICS.ARJ](http://cd.textfiles.com/silvercollection/disc3/WINDOWS/GRAPHS/WINTLICS.ARJ) → ICONARCS.EXE → *.ICA - Same files as above
"IC2" format:
- [ICM33.ZIP](http://cd.textfiles.com/psl/psl9312/WIN/GRAPHICS/ICM33.ZIP) → SAMPLE*.IC_ → SAMPLE*.ICA
Various:
- [dexvert samples: iconManagerIconArchive](https://sembiance.com/fileFormatSamples/archive/iconManagerIconArchive/)

## Original software

- Icon Manager (for Windows 3.x):
  - v1.0: [ICMN10.ZIP](http://cd.textfiles.com/ccbwindows93/ICONPRGM/ICMN10.ZIP)
  - v1.1A: [ICM11A.ZIP](http://cd.textfiles.com/ccbwindows93/ICONPRGM/ICM11A.ZIP)
  - v2.1 (1992-04-25): [ICM21.ZIP](http://cd.textfiles.com/ccbwindows93/ICONPRGM/ICM21.ZIP)
  - v3.1 (1992-11-23): [ICM31.ZIP](http://cd.textfiles.com/ccbwindows93/ICONPRGM/ICM31.ZIP)
  - v3.1a (1993-02-23): [ICM31A.ARJ](http://cd.textfiles.com/silvercollection/disc1/WINDOWS/GAMES/ICM31A.ARJ)
  - v3.3[1993-07-09]: [ICM.ZIP](http://cd.textfiles.com/psl/psl9310/WIN/GRAPHICS/ICM.ZIP)
  - v3.3[1993-09-15]: [ICM33.ZIP](http://cd.textfiles.com/psl/psl9312/WIN/GRAPHICS/ICM33.ZIP)
  - v3.6 (1995-03-01): [ICM36.ZIP](http://cd.textfiles.com/nightowl/nopv16/055A/ICM36.ZIP)
- Icon Manager for Windows NT:
  - v1.0 (beta) (1993-05-12):  [imn10.zip](http://cd.textfiles.com/ccbcurrsh1/window/nt_files/imn10.zip)
- [deark](https://entropymine.com/deark/)

## Related formats

- [Icon library (Impact Software)](../i/icon-library-impact-software.md) (.icl)

## Technical specification

From deark: little-endian. `ICM` or `IC2`, a zero byte, and the length of the file (4 bytes). The icons start at offset 18. Each has a byte with the bits per pixel (4), two positions, a name of 26 bytes in the newer kind, 512 bytes of pixels and 128 bytes of mask. All icons are 32 by 32 pixels, with the bottom line first.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Icon_Manager_icon_archive>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Icon_Manager_icon_archive), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Icon Manager Icon Archive)
- [deark: `modules/misc2.c` line 2851](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c#L2851)
