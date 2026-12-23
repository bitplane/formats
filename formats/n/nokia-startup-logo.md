---
id: nokia-startup-logo
name: "Nokia Startup Logo"
also_known_as: []
kinds: ["raster"]
extensions: ["nsl"]
mime_types: []
platforms: ["Nokia phones"]
developers: []
first_released: "~1999"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Nokia Startup Logo"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["nokiaStartupLogo"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# Nokia Startup Logo

Nokia Startup Logo (NSL) is a bi-level raster image format used by some Nokia phones.

## How to recognise it

Files begin with the ASCII string "`FORM`". They also contain "`NSLD`", and probably "`VERS`" and  "`MODL`".

Names other tools give it: `Nokia Startup Logo Editor bitmap`, `deark: nsl`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture |
| deark | decodes the picture: its source finds the picture block and saves it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Gammu](http://wammu.eu/gammu/) has code to read 84×48 NSL images (libgammu/service/gsmlogo.c), though it's not clear how to make use of it.
- [gnokii](http://www.gnokii.org/) appears to have code to read NSL images (common/gsm-filetypes.c).
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [deark](https://entropymine.com/deark/)

## Documentation

None found yet.

## Samples

- [Free Operator Logos](http://www.funsms.net/operator_logos.htm) → [223startuplogos.zip](http://www.funsms.net/software/logo/223startuplogos.zip) includes a few NSL files
- [dexvert samples: nokiaStartupLogo](https://sembiance.com/fileFormatSamples/image/nokiaStartupLogo/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

NSL appears to use a variant of [IFF](https://fileformats.archiveteam.org/wiki/IFF), with segment lengths stored in 2 bytes instead of 4.

The image dimensions are not stored in the file, but it may be possible to deduce them from the size of the bitmap (the "`NSLD`" chunk). Model 6110 uses a 504-byte bitmap having dimensions of 84×48 pixels. The gnokii software suggests that model 6210 uses a 768-byte bitmap of 96×60 pixels, and models 6510 and 7110 use an 864-byte bitmap of 96×65 pixels.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Nokia_Startup_Logo), CC0
- [dexvert: `src/format/image/nokiaStartupLogo.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/nokiaStartupLogo.js)
- [deark: `modules/nokia.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/nokia.c)
