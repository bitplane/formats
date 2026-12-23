---
id: vicar
name: "VICAR"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["vic", "vicar", "img"]
mime_types: []
platforms: []
developers: ["Jet Propulsion Laboratory"]
first_released: "~1966"
date_basis: "sourced"
registry_ids:
  just_solve: "VICAR"
  pronom: ["fmt/383"]
  wikidata: []
  loc: []
  dexvert: ["vicar"]
opened_by: "library"
status: draft
needs: ["versions"]
---

# VICAR

VICAR (Video Image Communication And Retrieval) is a raster image file format associated with the VICAR Image Processing System software, which is associated with NASA and JPL (Jet Propulsion Laboratory).

Sometimes this format is called VICAR2. Or maybe there are actually two different formats – it's not clear.

## How to recognise it

VICAR files begin with the ASCII string "LBLSIZE", which begins a "label" section containing space-separated attribute definitions, with no newlines.

There is no standard filename extension. If the filename has an extension, it may reflect the content of the image, rather than the file format.

Names other tools give it: `VICAR JPL image bitmap`, `PDS (VICAR) image data`, `Video Image Communication And Retrieval :vicar:`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| VICAR (Video Image Communication and Retrieval) Planetary File Format | not given | [fmt/383](https://pronom.nationalarchives.gov.uk/fmt/383) |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes |
| GDAL | decodes the picture |
| abydosconvert | decodes the picture |
| ImageMagick (via dexvert) | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick)
- [abydos](http://snisurset.net/code/abydos/)

## Documentation

- [The VICAR file format](http://www-mipl.jpl.nasa.gov/external/VICAR_file_fmt.pdf)
- [VICAR2 Image File Format](ftp://ftp.ncsa.uiuc.edu/misc/file.formats/graphics.formats/VICAR2.format)

### More links

- [The VICAR Image Processing System](http://www-mipl.jpl.nasa.gov/external/vicar.html)
- [VICAR2 File Format Summary](https://www.fileformat.info/format/vicar2/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)

## Samples

- <http://atmos.nmsu.edu/PDS/review/Jupiter/Cassini_Maps/> → *.map
- [dexvert samples: vicar](https://sembiance.com/fileFormatSamples/image/vicar/)

## Original software

None recorded yet.

## Related formats

- [PDS](../p/pds.md)
- [FITS](../f/flexible-image-transport-system.md)

## Technical specification

Not written yet.

## Open questions and notes

- ImageMagick reads 8, 16, 32 and 64-bit samples, one or three bands

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/VICAR>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/VICAR), CC0
- [gdal: `doc/source/drivers`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers)
- [dexvert: `src/format/image/vicar.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/vicar.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 459
- [im: `coders/vicar.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/vicar.c)
