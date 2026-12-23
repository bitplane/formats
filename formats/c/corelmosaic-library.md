---
id: corelmosaic-library
name: "CorelMOSAIC library"
also_known_as: ["CLB", "CLH"]
kinds: ["document, catalogue or container"]
extensions: ["clb", "clh"]
mime_types: []
platforms: ["Windows"]
developers: ["Corel"]
first_released: "<=1993"
date_basis: "sourced"
registry_ids:
  just_solve: "CorelMOSAIC library"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: []
---

# CorelMOSAIC library

A collection of drawings from CorelMOSAIC, a program that came with [CorelDRAW](../c/coreldraw.md) to look through pictures. It is a pair of files: `.clb` has small previews and facts, and `.clh` has the drawings.

## How to recognise it

The CLB file can probably be identified fairly reliably from its contents, but not in a nice easy way. It has no signature, and starts with a variable-length filename field.

The CLH file is just an [LHA](https://fileformats.archiveteam.org/wiki/LHA) compressed archive, with an unconventional filename extension.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| deark | preview only |

### From the ArchiveTeam wiki

- [Corel DRAW V3.0](https://archive.org/download/corel-draw-v-3.0)

See also [LHA](https://fileformats.archiveteam.org/wiki/LHA).

## Documentation

None found yet.

## Samples

- [CLIPLIB](https://archive.org/details/CLIPLIB1_ZIP) (also [here](http://cd.textfiles.com/mmplus/MEDIA/IMAGES/CLIP/CLIPLIB/))
- [XMASCLB.ZIP](http://cd.textfiles.com/640swstudio/CLIPART/XMASCLB.ZIP)
- [dexvert samples: corelMOSAIC](https://sembiance.com/fileFormatSamples/archive/corelMOSAIC/)

## Original software

- [CorelDRAW 5](https://archive.org/details/CorelDraw5) (1994), for Windows; whether its CorelMOSAIC writes this kind of library is not known
- [CorelDRAW 3](https://archive.org/download/corel-draw-v-3.0)

## Related formats

- [CorelDRAW](../c/coreldraw.md): the program it came with
- [Corel Gallery](../c/corel-gallery.md): Corel's later collections of drawings

## Technical specification

From deark's source and the wiki. The `.clb` file is a row of entries. Each has the length of a name (2 bytes), the name, the length of a preview (4 bytes), the preview as a Windows bitmap for one device, some keywords, and the size of the original file. The `.clh` file is an ordinary LHA archive.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/CorelMOSAIC_library>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CorelMOSAIC_library), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt)
- <https://archive.org/details/CorelDraw5>
