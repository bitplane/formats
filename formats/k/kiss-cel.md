---
id: kiss-cel
name: "KiSS CEL"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["cel", "kcf"]
mime_types: []
platforms: []
developers: []
first_released: "1991"
date_basis: "sourced"
registry_ids:
  just_solve: "KiSS CEL"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["kissCel"]
opened_by: "open tool"
status: draft
needs: ["versions"]
---

# KiSS CEL

KiSS CEL is a raster image file format associated with Kisekae Set System, a game(?) that involves making computerized "paper" dolls. Much of the information about it is in Japanese.

Its name has many variations. "KiSS" may instead be "KIS" or "KiSS/GS" (GS is the name of the specification), "CEL" may instead be "cell", and the words may be capitalized in any conceivable way.

The original KiSS graphics format uses two files for each image: a .CEL file containing the bitmap, and a (possibly shared) .KCF file containing the color palette. KCF files are also known as KiSS color files.

A KiSS doll is composed of multiple CEL files and (if necessary) KCF files, along with at least one [CNF](https://fileformats.archiveteam.org/wiki/KiSS_CNF) "configuration" script, and possibly other files, usually archived in an [LZH](https://fileformats.archiveteam.org/wiki/LHA) or [ZIP](https://fileformats.archiveteam.org/wiki/ZIP) file.

## How to recognise it

CEL and KCF files begin with a 4-byte ASCII signature: "`KiSS`".

Following that:
- 4-bit CEL files have bytes `0x20 0x04`.
- 8-bit CEL files have `0x20 0x08`.
- CKiSS files have `0x21 0x20` or `0x20 0x20`.
- KCF files have `0x10`.

Names other tools give it: `KiSS CEL bitmap`, `KISS/GS`, `KiSS Cel :cel:`, `image/x-kiss-cel`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture |
| abydosconvert | decodes the picture: marked "Yes" on its own list |
| GIMP | decodes the picture: its source reads .cel with a palette from .kcf |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [List of KiSS viewers](http://otakuworld.com/index.html?/kiss/viewers.htm)
- [GIMP](https://fileformats.archiveteam.org/wiki/GIMP) [Ed. note: We could not confirm that GIMP correctly writes CEL files.]
- [XnView](https://fileformats.archiveteam.org/wiki/XnView) (Apparently requires the KCF file to have the same base filename as the CEL file.)
- [abydos](http://snisurset.net/code/abydos/)
- [wuimg](https://codeberg.org/kaleido/wuimg)

## Documentation

- [English translation of KiSS/GS](http://otakuworld.com/kiss/download/kissfrmt.txt)

### More links

- [Kisekae Set System](https://en.wikipedia.org/wiki/Kisekae_Set_System)
- [The Big KiSS Page](http://otakuworld.com/kiss/)
- [What is KiSS](http://www.followtheowl.com/kiss.htm)
- [KiSS: Paper dolls for your computer](http://tigger.orpheusweb.co.uk/KISS/)

## Samples

- <http://otakuworld.com/kiss/free.htm>
- <http://www.followtheowl.com/dir/dl5.htm>
- [dexvert samples: kissCel](https://sembiance.com/fileFormatSamples/image/kissCel/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

The original KiSS CEL format supports 4- and 8-bit paletted images, with binary transparency. A newer version of it called Cherry KiSS (CKiSS) supports 32-bit RGBA images, and does not use a KCF file.

CEL and KCF files all begin with a 32-byte fixed header.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/KiSS_CEL>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/KiSS_CEL), CC0
- [dexvert: `src/format/image/kissCel.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/kissCel.js)
- [abydos' format list](http://snisurset.net/code/abydos/)
- `sources/p3/gimp/gimp-cel.c` (survey file; public link needed)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 236
