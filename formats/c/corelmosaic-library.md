---
id: corelmosaic-library
name: "CorelMOSAIC library"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["clb", "clh"]
mime_types: []
platforms: []
developers: []
first_released: "<=1993"
date_basis: "sourced"
registry_ids:
  just_solve: "CorelMOSAIC library"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: draft
needs: ["versions", "specification", "reverse engineering"]
---

# CorelMOSAIC library

CorelMOSAIC is an image management and gallery application. It is a component of [CorelDRAW](../c/coreldraw.md).

A CorelMOSAIC library is an image collection, in the form of a pair of files: .CLB and .CLH. The CLB file contains thumbnail images and some metadata. The CLH file contains the full image files.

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

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Corel DRAW V3.0](https://archive.org/download/corel-draw-v-3.0)
- [deark](https://entropymine.com/deark/)

See also [LHA](https://fileformats.archiveteam.org/wiki/LHA).

## Documentation

None found yet.

## Samples

- [CLIPLIB](https://archive.org/details/CLIPLIB1_ZIP) (also [here](http://cd.textfiles.com/mmplus/MEDIA/IMAGES/CLIP/CLIPLIB/))
- [XMASCLB.ZIP](http://cd.textfiles.com/640swstudio/CLIPART/XMASCLB.ZIP)
- [dexvert samples: corelMOSAIC](https://sembiance.com/fileFormatSamples/archive/corelMOSAIC/)

## Original software

- CorelDRAW 5 (1994); Windows 16-bit; full program
- Where: CorelDRAW 5 (1994) on archive.org
- Best starting point available: a program that writes it
- Remark: whether its MOSAIC writes this version was not checked

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- whether the disc's MOSAIC version writes this file was not checked
- Other work: PNGCrushCS open issue #911 (Corel Designer, CorelChart, Corel R.A.V.E., CorelMOSAIC)

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/CorelMOSAIC_library>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CorelMOSAIC_library), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt)
- <https://archive.org/details/CorelDraw5>
