---
id: intergraph-raster
name: "Intergraph Raster"
also_known_as: []
kinds: ["raster"]
extensions: ["cot", "cit", "rle", "rgb"]
mime_types: []
platforms: []
developers: ["Intergraph"]
first_released: "1986"
date_basis: "sourced"
registry_ids:
  just_solve: "Intergraph Raster"
  pronom: ["x-fmt/229"]
  wikidata: []
  loc: []
  dexvert: ["intergraphRasterImage"]
opened_by: "open tool"
status: researched
needs: []
---

# Intergraph Raster

Intergraph Raster (INGR) is a raster graphics format associated with geospatial products from Intergraph.

Some sources mention a bi-level format named Intergraph File Format, Intergraph, IntergraphRLE, or ITG. It's not clear whether this refers to a particular type of INGR file, or to an entirely different file format.

Intergraph Raster is apparently distinct from [Intergraph Standard File Formats](https://fileformats.archiveteam.org/wiki/Intergraph_Standard_File_Formats) (ISFF) <http://dgnlib.maptools.org/dgn.html>.

## How to recognise it

One source gives the following "partial listing" of INGR file extensions: .cot, .ctc, .rgb, .ctb, .grd, .crl, .tpe, .lsr, .rle, .cit, .g3, .g4, .tg4, .cmp, .jpg.

[XnView](https://fileformats.archiveteam.org/wiki/XnView) also gives .itg.

LEADTOOLS also gives .t27, .t29.

[PRONOM](https://fileformats.archiveteam.org/wiki/PRONOM) gives .ing.

The documentation implies that all INGR files begin with `0x08 0x09`.

Names other tools give it: `Intergraph Raster bitmap`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Intergraph Raster Image | not given | [x-fmt/229](https://pronom.nationalarchives.gov.uk/x-fmt/229) |

The file structure has versions 1, 2 and 3. The first two always have a header of 1,024 bytes, and version 3 can have more. The kind of picture is a number at offset 4. CMYK came in 1989 and JPEG in 1991 (Encyclopedia of Graphics File Formats).

## What opens it

| Program | What it does |
|---|---|
| GDAL up to 3.4 | reads and writes; later versions no longer have it |
| XnView | named in its format list, depth unknown |
| Image Alchemy | old converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Encyclopedia of Graphics File Formats: INGR](https://web.archive.org/web/20140903185431/http://oreilly.com/www/centers/gff/formats/ingr/index.htm) (2014 archive)

## Samples

- [dexvert samples: intergraphRasterImage](https://sembiance.com/fileFormatSamples/image/intergraphRasterImage/)

## Original software

- [Intergraph Systems Software](https://archive.org/details/intergraph_systems_software_02DEC1998), 2 December 1998, for Intergraph's own computers and other Unix systems; four CDs. Disc 3 has parts called `RASTERC1` to `RASTERC4`
- [Intergraph Multimedia CD-ROM, spring 1994](https://archive.org/details/intergraph_multimediacdrom_spring1994), presents Intergraph's raster programs I/RAS and I/RAS B
- [MicroStation 5.0](https://archive.org/details/ustnv5), 1993, for DOS; the drawing program that Intergraph sold, with support for raster pictures

None of them was opened for this page. A copy of I/RAS B itself wasn't found.

## Related formats

None recorded yet.

## Technical specification

From the Encyclopedia of Graphics File Formats: little-endian. The header is made of blocks of 512 bytes. The first describes the picture, and the second can hold the colours. The picture can be plain, packed in one of many ways, or cut into squares.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Encyclopedia of Graphics File Formats: INGR](https://web.archive.org/web/20140903185431/http://oreilly.com/www/centers/gff/formats/ingr/index.htm) (2014 archive): ready by 1986, made public in 1991
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Intergraph_Raster), CC0
- [gdal: `NEWS.md` line 10405](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/NEWS.md#L10405)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 215
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Intergraph Raster bitmap)
