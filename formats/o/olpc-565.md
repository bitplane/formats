---
id: olpc-565
name: "OLPC 565"
also_known_as: []
kinds: ["raster"]
extensions: ["565"]
mime_types: []
platforms: []
developers: []
first_released: "<=2007"
date_basis: "sourced"
registry_ids:
  just_solve: "OLPC 565"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["olpc565"]
opened_by: "open tool"
status: draft
needs: ["versions"]
---

# OLPC 565

OLPC 565 format is a raster graphics format used for icons shown while booting an OLPC (One Laptop Per Child) laptop. Or something like that.

It is a simple uncompressed 16 bits/pixel color format.

## How to recognise it

Files begin with the ASCII signature "`C565`".

Names other tools give it: `OLPC 565 bitmap`, `OLPC firmware icon image data`, `deark: olpc565`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture |
| deark | decodes the picture: its source reads the 16-bit pixels |
| tomsViewer (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [bmp24rgb565.fth, rgb565bmp24.fth](http://code.coreboot.org/p/openfirmware/source/tree/HEAD/ofw/gui) ([Forth](https://fileformats.archiveteam.org/wiki/Forth) programs)
- [deark](https://entropymine.com/deark/)
- [wuimg](https://codeberg.org/kaleido/wuimg)
- [Tom's Editor Desktop](https://fileformats.archiveteam.org/wiki/Tom%27s_Editor_Desktop)

## Documentation

- [Format description](http://code.coreboot.org/p/openfirmware/source/tree/HEAD/cpu/x86/pc/olpc/images/README)

### More links

- [OLPC Wiki: Open Firmware](http://wiki.laptop.org/go/Open_Firmware)

## Samples

- [Files from Open Firmware source code](http://code.coreboot.org/p/openfirmware/source/tree/HEAD/cpu/x86/pc/olpc/images)
- [dexvert samples: olpc565](https://sembiance.com/fileFormatSamples/image/olpc565/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/OLPC_565>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/OLPC_565), CC0
- [dexvert: `src/format/image/olpc565.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/olpc565.js)
- [deark: `modules/misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c)
