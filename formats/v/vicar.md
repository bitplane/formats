---
id: vicar
name: "VICAR"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["vic", "vicar", "img"]
mime_types: []
platforms: []
developers: ["NASA Jet Propulsion Laboratory"]
first_released: "~1966"
date_basis: "estimate, with a sourced limit of >=1966"
registry_ids:
  just_solve: "VICAR"
  pronom: ["fmt/383"]
  wikidata: []
  loc: []
  dexvert: ["vicar"]
opened_by: "library"
status: researched
needs: ["date"]
---

# VICAR

Pictures from VICAR (Video Image Communication and Retrieval), an image processing system that NASA's Jet Propulsion Laboratory has developed since 1966. Many pictures from space probes are stored this way.

## How to recognise it

Files start with the text `LBLSIZE=`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Before 8.0 | not found | Some parts of the label can be missing | [Robert Deen: the VICAR file format](https://web.archive.org/web/20161224091939/http://www-mipl.jpl.nasa.gov/external/VICAR_file_fmt.pdf) |
| 8.0 and later | not found | Property labels and notes on the computer that made the file | as above |
| Any | not given | [fmt/383](https://pronom.nationalarchives.gov.uk/fmt/383) | PRONOM |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes |
| GDAL | decodes the picture |
| abydosconvert | decodes the picture |
| ImageMagick (via dexvert) | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The VICAR file format](https://web.archive.org/web/20161224091939/http://www-mipl.jpl.nasa.gov/external/VICAR_file_fmt.pdf)

### More links

- [The VICAR Image Processing System](https://nasa-ammos.github.io/VICAR-DOCS/)
- [VICAR2 File Format Summary](https://www.fileformat.info/format/vicar2/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [VICAR.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FVICAR2%2FVICAR.TXT): the format for VICAR 8.0 or later, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

- <http://atmos.nmsu.edu/PDS/review/Jupiter/Cassini_Maps/> → *.map
- [dexvert samples: vicar](https://sembiance.com/fileFormatSamples/image/vicar/)
- [SPLIT.IMG](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FVICAR2%2FSPLIT.IMG), [GULAMONS.IMG](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FVICAR2%2FGULAMONS.IMG), [VOLCTAIL.IMG](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FVICAR2%2FVOLCTAIL.IMG), on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Original software

None recorded yet.

## Related formats

- [PDS](../p/pds.md): NASA's archive format; its files can have a VICAR label inside
- [FITS](../f/flexible-image-transport-system.md): built in a similar way, used in astronomy

## Technical specification

From the description by Robert Deen of JPL.

- The file starts with a label, plain text made of `KEYWORD=value` pairs. `LBLSIZE` is always first and gives the size of the label in bytes.
- System entries come first, then properties of the picture, then the history: one entry for every program that worked on it.
- `NL` and `NS` give the number of lines and of pixels in a line, `NB` the number of bands, and `ORG` how the bands are mixed.
- `FORMAT` gives the kind of number: `BYTE`, `HALF` (16 bits), `FULL` (32 bits), `REAL`, `DOUB` or `COMP`. `INTFMT` and `REALFMT` say how the computer that made the file stored them.
- `RECSIZE` is the size of a record in bytes. `NLB` records with other data can come before the pixels, and `NBB` bytes at the start of each record are not pixels. So the first pixel is at `LBLSIZE` + `NLB` × `RECSIZE` + `NBB`.
- With `ORG` = `BSQ` whole bands follow each other, with `BIL` the rows of all bands take turns, with `BIP` the pixels.
- The pixels follow in records of one fixed size. If the label outgrew its place, the rest of it is at the end of the file (`EOL=1`).

## Open questions and notes

- The year 1966 is when work on the software began. The format of its first files may have been different.
- ImageMagick also takes files that start with `NJPL1I` or `PDS_VERSION_ID`.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/VICAR>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/VICAR), CC0
- [gdal: `doc/source/drivers`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers)
- [dexvert: `src/format/image/vicar.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/vicar.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 459
- [im: `coders/vicar.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/vicar.c)
- [NASA-AMMOS: VICAR](https://github.com/NASA-AMMOS/VICAR)
- [Robert Deen: the VICAR file format](https://web.archive.org/web/20161224091939/http://www-mipl.jpl.nasa.gov/external/VICAR_file_fmt.pdf), archived; the original site does not answer
- [Encyclopedia of Graphics File Formats: VICAR2](https://www.fileformat.info/format/vicar2/egff.htm)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
