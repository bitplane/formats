---
id: ccx-corel
name: "CCX (Corel)"
also_known_as: ["CCX", "Corel Clipart"]
kinds: ["vector"]
extensions: ["ccx"]
mime_types: []
platforms: ["Windows"]
developers: ["Corel"]
first_released: "<=1998"
date_basis: "sourced limit: the dates of the oldest files seen, on a disc of Corel Gallery 1,300,000"
registry_ids:
  just_solve: "CCX (Corel)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["corelClipart"]
opened_by: "open tool"
status: researched
needs: ["date", "versions"]
---

# CCX (Corel)

Corel CCX is a vector graphics file format, used for example in the Corel Gallery 1 Million clip art collection. It is a compressed form of [CMX](../c/cmx.md) (Corel Presentation Exchange).

See also [Corel Gallery](../c/corel-gallery.md).

## How to recognise it

CCX files start with "`RIFF`", and have "`CDRX`" at offset 8.

Names other tools give it: `Corel Clipart`, `RIFF Datei: unbekannter Typ 'CDRX'`, `Generic RIFF file CDRX`, `deark: corel_ccx`.

## Versions and variants

No versions were found.

## What opens it

| Program | What it does |
|---|---|
| uniconvertor | separate converter |
| deark | separate converter: unpacks to CMX, which still needs a CMX reader |
| XnView | preview only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [UniConvertor](https://sk1project.net/uc2/)

## Documentation

- [deark: `corel.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/corel.c), module `corel_ccx`

### More links

- [Corel: file formats of CorelDRAW X8](https://support.corel.com/hc/en-us/articles/115005407707-CorelDRAW-Graphics-Suite-X8-Supported-file-formats) (the site refuses automated readers; not checked)

## Samples

- [CCX Samples](https://archive.org/details/GALLERYCorelClipart-roverinfo)
- [dexvert samples: corelClipart](https://sembiance.com/fileFormatSamples/image/corelClipart/)
- [Corel Gallery 380,000](https://archive.org/details/61cvf4sj53l.ac): `Clipart/ACTORS/A2ACTR00.ccx` of 12 May 1999 in `GLRY38_01.iso` and `Clipart/International Cuisine/CHEF001.ccx` in `GLRY38_03.iso` (not opened)
- [Corel Gallery 1,300,000](https://archive.org/details/glry13m01): `Clipart/FRAMES`, with files of October 1998, in `GLRY1_3M_03.iso` (not opened)

## Original software

- [Corel Gallery 380,000](https://archive.org/details/61cvf4sj53l.ac), 1999, for Windows
- [Corel Gallery 1,300,000](https://archive.org/details/glry13m01), 2000, for Windows
- [Corel Gallery 1,000,000](https://archive.org/details/corel_gallery_1000000_win95), 1998, for Windows 95. No CCX file was seen on the two discs whose lists were read

None of them was opened for this page.

## Related formats

- [CMX](../c/cmx.md): what it holds after unpacking
- [Corel Gallery](../c/corel-gallery.md): the clip art collections that use it

## Technical specification

From deark's source. The file is a RIFF file of the kind `CDRX`. A part named `pack` holds the drawing, packed with the common zlib method. To get a [CMX](../c/cmx.md) file, a reader changes the kind to `CMX1`, unpacks this part and puts the result in its place.

## Open questions and notes

- Some lists name a format `.cpx` as "CMX compressed". The wiki found hardly any trace of it.

## Sources

- Date: the list of files of [Corel Gallery 1,300,000](https://archive.org/details/glry13m01), third disc, with files of October 1998
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CCX_(Corel)), CC0
- [dexvert: `src/format/image/corelClipart.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/corelClipart.js)
- [deark: `modules/corel.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/corel.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 102
- [deark: `corel.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/corel.c)
