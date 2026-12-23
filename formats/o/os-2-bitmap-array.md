---
id: os-2-bitmap-array
name: "OS/2 Bitmap Array"
also_known_as: []
kinds: ["raster"]
extensions: ["bga", "bmp", "ico"]
mime_types: []
platforms: ["OS/2"]
developers: []
first_released: "~1988"
date_basis: "estimate, with a sourced limit of >=1987"
registry_ids:
  just_solve: "OS/2 Bitmap Array"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["date", "versions"]
---

# OS/2 Bitmap Array

OS/2 bitmap array (also called Bitmap Graphics Array or BGA) is a container format for one or more images in (OS/2-style) [BMP](../b/bmp.md), [OS/2 Icon](../o/os-2-icon.md), and/or [OS/2 Pointer](../o/os-2-pointer.md) format.

BGA files are sometimes embedded as resources in OS/2 [Linear Executable](https://fileformats.archiveteam.org/wiki/Linear_Executable) files. [OS/2 Icon](../o/os-2-icon.md) files often use the BGA container format.

## How to recognise it

A BGA file begins with ASCII "`BA`". At offset 14 is the type signature of the first image in the file, which will be "`BM`", "`CI`", "`IC`", "`CP`", or "`PT`".

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | unpacks the pictures inside: os2bmp module extracts the BMP, icon and pointer files, which it also decodes |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [deark](https://entropymine.com/deark/) can extract the contents of BGA files

## Documentation

- [OS/2 Presentation Manager Programming Reference Guide, Vol III](http://www.fileformat.info/format/os2bmp/spec/902d5c253f2a43ada39c2b81034f27fd/view.htm)

- Notes: OS/2 Presentation Manager Programming Reference, volume III

## Samples

#### BA/BM
- [CARDBMPS.ZIP](http://cd.textfiles.com/hobbesos29709/disk2/MULTIMED/BMP/CARDBMPS.ZIP) → 9S.BMP, DIAMOND.BMP, HEART.BMP, MASK.BMP, SPADE.BMP
- [MEMSZ128.ZIP](http://cd.textfiles.com/powerpakgold/OS2/MEMSZ128.ZIP) → MEMSIZE.BMP
#### BA/CI
- Refer to [OS/2 Icon](../o/os-2-icon.md).
- [dexvert samples: os2BitmapArray](https://sembiance.com/fileFormatSamples/archive/os2BitmapArray/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/OS/2>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/OS/2_Bitmap_Array), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 531
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 313
- <http://www.fileformat.info/format/os2bmp/spec/902d5c253f2a43ada39c2b81034f27fd/view.htm>
