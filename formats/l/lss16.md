---
id: lss16
name: "LSS16"
also_known_as: []
kinds: ["raster"]
extensions: ["lss", "16"]
mime_types: []
platforms: []
developers: []
first_released: "2001"
date_basis: "sourced; first version of the boot loader that could show pictures"
registry_ids:
  just_solve: "LSS16"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["lss16"]
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# LSS16

A 16-colour picture used as the start-up screen of SYSLINUX, a small Linux boot loader that is part of the Syslinux Project. Its manual calls it "an ad hoc format". Pictures are shown at 640×480.

## How to recognise it

Begins with `3D F3 13 14`. The extensions seen are `.lss` and `.16`.

Names other tools give it: `LSS16 SYSLINUX Splash image`, `SYSLINUX' LSS16 image data`, `deark: lss16`, `LSS16 :lss:`.

## Versions and variants

Only one layout is known.

| Version | Date | What changed | Source |
|---|---|---|---|
| Syslinux 1.60 | 10 April 2001 | First version that could show start-up pictures | [list of changes](https://github.com/geneC/syslinux/blob/5e426532210bb830d2d7426eb8d8c154d9dfcba6/NEWS), [release note](https://mirrors.edge.kernel.org/pub/linux/utils/boot/syslinux/1.xx/syslinux-1.60.lsm) |

## What opens it

| Program | What it does |
|---|---|
| [`ppmtolss16`](https://github.com/geneC/syslinux/blob/5e426532210bb830d2d7426eb8d8c154d9dfcba6/utils/ppmtolss16) and `lss16toppm` (Syslinux, Perl) | the owner's own scripts: turn a PPM into this format and back |
| [deark](https://entropymine.com/deark/) | decodes the picture |
| Konvertor | listed by the ArchiveTeam wiki |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [`ppmtolss16`](https://github.com/geneC/syslinux/blob/5e426532210bb830d2d7426eb8d8c154d9dfcba6/utils/ppmtolss16): the notes at the top of the script are the specification
- [SYSLINUX manual](https://github.com/geneC/syslinux/blob/5e426532210bb830d2d7426eb8d8c154d9dfcba6/doc/syslinux.txt): how the pictures are shown

## Samples

- [dexvert samples: lss16](https://sembiance.com/fileFormatSamples/image/lss16/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `0x1413F33D` |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 48 | 16 colours, red, green and blue, one byte each, 0 to 63 |
| 56 | | pixels |

The pixels are half-bytes. A value different from the pixel before it is one pixel of that colour. The same value again starts a run, and the next half-byte is the length. If that is 0, the next two half-bytes, low one first, give a number, and the length is that number plus 16. In each byte the low half comes first. Each row starts afresh with 0 as "the pixel before", and is filled up to a whole byte.

## Open questions and notes

None recorded yet.

## Sources

- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/LSS16), CC0
- [deark: `modules/misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 246
- [`ppmtolss16`](https://github.com/geneC/syslinux/blob/5e426532210bb830d2d7426eb8d8c154d9dfcba6/utils/ppmtolss16)
- [SYSLINUX manual](https://github.com/geneC/syslinux/blob/5e426532210bb830d2d7426eb8d8c154d9dfcba6/doc/syslinux.txt)
- Date: [Syslinux 1.60 release note](https://mirrors.edge.kernel.org/pub/linux/utils/boot/syslinux/1.xx/syslinux-1.60.lsm)
- [Syslinux list of changes](https://github.com/geneC/syslinux/blob/5e426532210bb830d2d7426eb8d8c154d9dfcba6/NEWS)
