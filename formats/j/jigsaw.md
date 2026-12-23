---
id: jigsaw
name: "Jigsaw (Walter A. Kuhn)"
also_known_as: []
kinds: ["raster"]
extensions: ["jig", "sav"]
mime_types: []
platforms: ["Windows"]
developers: ["Walter A. Kuhn"]
first_released: "<=1993"
date_basis: "sourced"
registry_ids:
  just_solve: "Jigsaw (Walter A. Kuhn)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["jigsawPuzzle"]
opened_by: "open tool"
status: researched
needs: []
---

# Jigsaw (Walter A. Kuhn)

Jigsaw Puzzle (.JIG) is a file format associated with Jigsaw 2, a jigsaw puzzle game for Windows 3.x. The game was developed by Walter A. Kuhn.

A JIG file contains a raster graphics image, and other data. The .SAV variant seems to be the same format, except that it also contains a save state.

If Jigsaw version 1 exists, it hasn't been located.

## How to recognise it

A JIG file starts with an embedded [BMP](../b/bmp.md) file (presumably BMPv3), except that the signature bytes are changed from "`BM`" to "`JG`".

Note that the signature alone does not distinguish JIG from [ART (AOL compressed image)](../a/art-aol-compressed-image.md).

Names other tools give it: `Jigsaw Puzzle`, `deark: jigsaw_wk`, `JIGSAW :jig:`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| `.jig` | by 1993 | The puzzle picture | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Jigsaw_(Walter_A._Kuhn)) |
| `.sav` | not given | The same, plus a saved game | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Jigsaw_(Walter_A._Kuhn)) |

Program versions found: 2.00, 2.14 and 2.17. Whether a version 1 existed isn't known.

## What opens it

| Program | What it does |
|---|---|
| deark | unpacks the pictures inside: the picture is a BMP whose first two bytes are "JG" instead of "BM" |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No document was found.

## Samples

- Some JIG files are included with the software.
- [JIGPUZ00.ZIP](http://cd.textfiles.com/nightowl/nopv12/052A/JIGPUZ00.ZIP), [JIGPUZ01.ZIP](http://cd.textfiles.com/nightowl/nopv12/052A/JIGPUZ01.ZIP), [JIGPUZ02.ZIP](http://cd.textfiles.com/nightowl/nopv12/052A/JIGPUZ02.ZIP), [JIGPUZ03.ZIP](http://cd.textfiles.com/nightowl/nopv12/052A/JIGPUZ03.ZIP)
- [Pegasus Vol.3](https://archive.org/details/pegasusvol3) → Pegasus_Vol_3_CD1.iso → PEGASUS/WIN31/GAMES_2/JIGPUZ05.ZIP
- [dexvert samples: jigsawPuzzle](https://sembiance.com/fileFormatSamples/image/jigsawPuzzle/)

## Original software

Jigsaw 2 for Windows 3.x, by Walter A. Kuhn. Whether it can make new .jig files is not known to us.

- [JIGSAW20.ZIP](http://cd.textfiles.com/nightowl/nopv12/052A/JIGSAW20.ZIP), version 2.00
- [Pegasus Vol. 3](https://archive.org/details/pegasusvol3), JIGSAW21.ZIP, version 2.14
- [WDR Computer Club Digital CD 03/98](https://archive.org/details/cc-9803-2), JIGSAW20.ZIP, version 2.17

## Related formats

- [BMP](../b/bmp.md): the picture stored inside
- [ART (AOL)](../a/art-aol-compressed-image.md): some files also begin with `JG`, but the format is unrelated

## Technical specification

- Offset 0: a complete Windows BMP file whose first two bytes are `JG` instead of `BM`. Everything else about the picture is as in [BMP](../b/bmp.md).
- After the end of the BMP (its size is the 32-bit number at offset 2): puzzle data, not described anywhere we found.

To get the picture, change the first two bytes and cut the file at that size; deark does this.

## Open questions and notes

- The data after the BMP is unknown.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Jigsaw_(Walter_A._Kuhn)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Jigsaw_(Walter_A._Kuhn)), CC0
- [deark: `modules/bmp.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/bmp.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 229
