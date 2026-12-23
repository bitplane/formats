---
id: rgfx
name: "RGFX"
also_known_as: ["IFF-RGFX"]
kinds: ["raster"]
extensions: ["rgfx", "rgx"]
mime_types: []
platforms: ["Amiga"]
developers: ["Andreas Kleinert"]
first_released: "1997"
date_basis: "sourced"
registry_ids:
  just_solve: "RGFX"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["rgfx"]
opened_by: "open tool"
status: researched
needs: []
---

# RGFX

A picture format for the Amiga by Andreas Kleinert. It holds many more kinds of picture than the Amiga's older [ILBM](../i/ilbm.md), up to 32-bit floating point values for each colour.

## How to recognise it

Files begin with `'F' 'O' 'R' 'M' ?? ?? ?? ?? 'R' 'G' 'F' 'X'`.

Names other tools give it: `IFF Retargetable Graphics bitmap`, `deark: rgfx (IFF-RGFX)`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1.0 | 16 November 1997 | First version | [Aminet](https://morphos.aminet.net/dev/misc/IFF-RGFX.readme) |
| 2.0 | 28 August 2004 | not looked up | [Aminet](https://morphos.aminet.net/dev/misc/IFF-RGFX.readme) |
| 3.0 | 31 January 2006 | not looked up | [Aminet](https://morphos.aminet.net/dev/misc/IFF-RGFX.readme) |
| 4.0 | 16 August 2012 | not looked up | [Aminet](https://morphos.aminet.net/dev/misc/IFF-RGFX.readme) |
| 4.1 | 31 August 2012 | The newest one found | [Aminet](https://morphos.aminet.net/dev/misc/IFF-RGFX.readme) |

## What opens it

| Program | What it does |
|---|---|
| [RGFX datatype](http://aminet.net/package/util/dtype/RGFX-DT) (Amiga) | the owner's own; there are others [for AmigaOS 3.5](http://aminet.net/package/util/dtype/RGFX-DT35) and [for AmigaOS 4](http://aminet.net/package/util/dtype/rgfx_dt_os4) |
| deark | decodes pictures with 256 colours or 24 bits, not packed or packed with XPK. Other kinds are refused |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [IFF-RGFX](http://aminet.net/package/dev/misc/IFF-RGFX), Andreas Kleinert: the format's description and a C header, version 4.1

## Samples

- [dexvert samples: rgfx](https://sembiance.com/fileFormatSamples/image/rgfx/)

## Original software

- DT2RGFX, a part of the [RGFX datatype](http://aminet.net/package/util/dtype/RGFX-DT): Amiga; turns any picture that the Amiga can open into this format

## Related formats

- [ILBM](../i/ilbm.md): the older format of the same family

## Technical specification

The file is an IFF file with the type `RGFX`. Its main blocks are:

| Block | What is there |
|---|---|
| `RGHD` | width, height, bits, bytes in a row, way of packing |
| `RSCM` | the Amiga's screen mode |
| `RCOL` | the palette |
| `RBOD` | the pixels |

The way of packing is 0 (none), 1 (XPK, a system with many packers) or 2 (ZIP). Pictures can have 1 to 8 bits with a palette, 15, 16, 24, 32, 48 or 64 bits, and 96 or 128 bits with floating point.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://morphos.aminet.net/dev/misc/IFF-RGFX.readme>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/RGFX), CC0
- <http://aminet.net/package/util/dtype/RGFX-DT>
- <https://morphos.aminet.net/util/dtype/rgfx_dt_os4.readme>
- <http://aminet.net/package/dev/misc/IFF-RGFX>
- <https://morphos.aminet.net/dev/misc/IFF-RGFX.readme>
- <https://amithlon.aminet.net/package/util/dtype/rgfx_dt_os4>
- [deark: `modules/iff.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/iff.c)
