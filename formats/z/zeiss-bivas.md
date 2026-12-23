---
id: zeiss-bivas
name: "Zeiss BIVAS"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["dta"]
mime_types: []
platforms: []
developers: ["Carl Zeiss"]
first_released: "<=1991"
date_basis: "sourced limit, for the files that netpbm reads"
registry_ids:
  just_solve: "Zeiss BIVAS"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Zeiss BIVAS

Zeiss BIVAS image is a raster image format associated with Zeiss scanning electron microscopes.

It is related to [KONTRON](../k/kontron.md) IMG format. The distinction between these two formats is not clear.

It is not the same as [Zeiss LSM](../l/lsm.md) format.

## How to recognise it

No signature. In the files that netpbm reads, the size of the file is the number of pixels plus 1024.

## Versions and variants

The name BIVAS comes from XnView. netpbm calls its files "Zeiss confocal", which is another kind of microscope. It isn't certain that the two are the same format.

## What opens it

| Program | What it does |
|---|---|
| netpbm zeisstopnm | reads; no writing |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [GrafX2](http://pulkomandy.tk/projects/GrafX2) (format named "img")
- [PV](https://web.archive.org/web/20121217072148/http://w-wiedmann.homepage.t-online.de/homepage.htm) (archived copy) (MS-DOS binary)

## Documentation

- [netpbm: `zeisstopnm.c`](https://sourceforge.net/p/netpbm/code/HEAD/tree/trunk/converter/other/zeisstopnm.c), with a description that a Zeiss engineer gave in 1991

## Samples

None recorded yet.

## Original software

None found.

## Related formats

- [KONTRON](../k/kontron.md)
- [Zeiss LSM](../l/lsm.md): another microscope format by Zeiss

## Technical specification

These are the files that netpbm reads. The pixels come first, one byte each. A block of 1024 bytes ends the file. It has a colour table with 256 values each for blue, red and green, then the width and the height, and then texts from the screen of the microscope.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://sourceforge.net/p/netpbm/code/HEAD/tree/trunk/converter/other/zeisstopnm.c>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Zeiss_BIVAS), CC0
- [netpbm: `zeisstopnm.c`](https://sourceforge.net/p/netpbm/code/HEAD/tree/trunk/converter/other/zeisstopnm.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 503
