---
id: intergraph-raster
name: "Intergraph Raster"
also_known_as: []
kinds: ["raster"]
extensions: ["cot", "cit", "rle", "rgb"]
mime_types: []
platforms: []
developers: []
first_released: "~1986"
date_basis: "sourced"
registry_ids:
  just_solve: "Intergraph Raster"
  pronom: ["x-fmt/229"]
  wikidata: []
  loc: []
  dexvert: ["intergraphRasterImage"]
opened_by: "open tool"
status: draft
needs: ["versions"]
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

## What opens it

| Program | What it does |
|---|---|
| GDAL≤3.4 (INGR driver) | decodes the picture: driver removed later; the source is still in the 3.4 tree |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [GDAL](http://www.gdal.org/)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [Image Alchemy](https://fileformats.archiveteam.org/wiki/Image_Alchemy)

Note that GDAL has removed support for this format in recent versions.

One way to get a version of GDAL which still has support, is to install FreeBSD 13.1-RELEASE from the DVD image and install the binary GDAL 3.4.2 package from the DVD.

## Documentation

- [Intergraph Raster File Format](https://web.archive.org/web/20140903185431/<http://oreilly.com/www/centers/gff/formats/ingr/index.htm)> (from archive.org)
- Intergraph Raster File Format Reference (formerly at <ftp://ftp.intergraph.com/pub/bbs/scan/note/rffrgps.zip)>

- Specification: <https://web.archive.org/web/20140903185431/http://oreilly.com/www/centers/gff/formats/ingr/index.htm>
- Notes: Intergraph Raster File Format, O'Reilly GFF

### More links

- [GDAL: Intergraph Raster Format](http://www.gdal.org/frmt_intergraphraster.html)
- [LEADTOOLS: IntergraphRLE and Intergraph Raster File Formats](https://www.leadtools.com/help/leadtools/v19/main/api/itgfmt.html)
- [Intergraph](https://en.wikipedia.org/wiki/Intergraph)

## Samples

- [dexvert samples: intergraphRasterImage](https://sembiance.com/fileFormatSamples/image/intergraphRasterImage/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Intergraph_Raster>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Intergraph_Raster), CC0
- [gdal: `NEWS.md` line 10405](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/NEWS.md#L10405)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 215
- <https://web.archive.org/web/20140903185431/http://oreilly.com/www/centers/gff/formats/ingr/index.htm>
