---
id: grob
name: "GROB"
also_known_as: []
kinds: ["raster"]
extensions: ["grb", "gro"]
mime_types: []
platforms: ["HP 48"]
developers: []
first_released: "~1990"
date_basis: "sourced"
registry_ids:
  just_solve: "GROB"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["grob"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# GROB

GROB is a (usually) bi-level raster graphics format associated with HP-48 and HP-49 series calculators.

There are two ways to encode a GROB image: "binary" and "ASCII". Sometimes, GROB images are also [ASC-encoded](https://fileformats.archiveteam.org/wiki/ASCII_Encoded_HP_48_Object).

## How to recognise it

A binary GROB file begins with "`HPHP48`" or "`HPHP49`", and has bytes `1E 2B` at offset 8.

ASCII format apparently begins with "`GROB`". An ASCII GROB might be embedded inside a script, or preceded by a "`%%HP`" header line, so it won't necessarily start at the beginning of the file.

Names other tools give it: `HP 48 binary - Rev D (GROB)`, `HP-48 Graphic Object Bitmap`, `HP-49 Graphic Object Bitmap`, `HP 49 binary - Rev X (GROB)`, `HP ASII GROB bitmap`, `HP 49 binary (GROB)`, `HP 49 series binary transfer data`, `deark: grob`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture |
| abydosconvert | decodes the picture |
| RECOIL | decodes the picture: binary file with HP header, and the text form |
| XnView | named in its format list, depth unknown |
| imageAlchemy (run by dexvert, dos) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [grob.to.bitmap](http://ftp.funet.fi/index/misc/hp48sx/graphics/grob.to.bitmap)
- [grob2eps.c](http://ftp.funet.fi/index/misc/hp48sx/graphics/grob2eps.c)
- [My HP48 and HP49 software](http://homepage.univie.ac.at/Georg.Zotti/hp/index.html) → [hp48-mf-0.6.zip](http://homepage.univie.ac.at/Georg.Zotti/hp/hp48-mf-0.6.zip) → hp48.dtx → grob2eps.c
- [Farbfeld Utilities](https://fileformats.archiveteam.org/wiki/Farbfeld_Utilities)

## Documentation

None found yet.

## Samples

#### Binary
- <http://cd.textfiles.com/hhot/CALCUL~5/HP48G/GRAPHICS/> ...
- [GROBS1.ZIP](http://cd.textfiles.com/blackphiles/PHILES/HP48_1/GROBS1.ZIP), [GROBS2.ZIP](http://cd.textfiles.com/blackphiles/PHILES/HP48_1/GROBS2.ZIP)
- [grobs49.zip](http://www.hpcalc.org/details.php?id=4228)
#### ASCII
- [supercarsgrob.zip](http://www.hpcalc.org/details.php?id=4552)
- [dexvert samples: grob](https://sembiance.com/fileFormatSamples/image/grob/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

Binary format has an 18-byte header, followed by the pixel data.

#### Grayscale images

Although the format only really supports bi-level images, some images are intended to be interpreted as grayscale with 2 bits/pixel (or perhaps more). The physical image consists of the bit-planes stacked vertically. Unfortunately, there does not seem to be any way to detect whether this is the case.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/GROB>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GROB), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 308
- [dexvert: `src/format/image/grob.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/grob.js)
- [recoil: `recoil.fu` line 5296](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L5296)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 182
