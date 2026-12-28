---
id: pm-xv-image
name: "PM (XV image)"
also_known_as: []
kinds: ["raster"]
extensions: ["pm"]
mime_types: []
platforms: []
developers: []
first_released: "<=1999"
date_basis: "sourced limit: XnView's format list of October 1999 names it; our estimate without a source: about 1989"
registry_ids:
  just_solve: "PM (XV image)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["pmXV"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# PM (XV image)

PM is a raster image file format.

It is supported by the XV graphics software. According to XV's documentation, "this format was developed at Penn, and is rarely seen outside of Penn."

To be clear, this is not XV's native image format. But we need a name for it, and the name PM is also used by several [other formats](https://fileformats.archiveteam.org/wiki/PM).

## How to recognise it

`VIEW` means high byte first, `WEIV` low byte first.

## Versions and variants

| Pixel kind | Code |
|---|---|
| `PM_A` | 0x8000 |
| `PM_C`, bytes | 0x8001 |
| `PM_S` | 0x8002 |
| `PM_I` | 0x8004 |
| `PM_F` | 0xC004 |

From [XV's source](https://github.com/jasper-software/xv/blob/99d8e79c67057e34dea65fafecca86855a125545/src/xvpm.c). No version numbers are used.

## What opens it

| Program | What it does |
|---|---|
| deark | reads byte pixels with 1 or 3 planes and one band; refuses the rest; marked experimental |
| XnView | named in its format list, depth unknown |
| XV | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)

## Documentation

- [XV: `xvpm.c`](https://github.com/jasper-software/xv/blob/99d8e79c67057e34dea65fafecca86855a125545/src/xvpm.c), with the header layout

## Samples

- [dexvert samples: pmXV](https://sembiance.com/fileFormatSamples/image/pmXV/)

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

The header is seven 32-bit numbers: signature, planes, rows, columns, bands, pixel kind and comment length. The picture follows, one plane after another, not compressed. The comment comes last.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/19991001211954/http://perso.wanadoo.fr:80/pierre.g/html/formats.html), archived 1 October 1999
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PM_(XV_image)), CC0
- [deark: `modules/misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 318
- <https://github.com/jasper-software/xv/blob/99d8e79c67057e34dea65fafecca86855a125545/src/xvpm.c>
