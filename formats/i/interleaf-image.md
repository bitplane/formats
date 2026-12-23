---
id: interleaf-image
name: "Interleaf image"
also_known_as: []
kinds: ["raster"]
extensions: ["iimg", "img"]
mime_types: []
platforms: []
developers: []
first_released: "<=1994"
date_basis: "sourced"
registry_ids:
  just_solve: "Interleaf image"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["interleafImage"]
opened_by: "library"
status: draft
needs: ["versions", "specification"]
---

# Interleaf image

Interleaf image (or Interleaf bitmap, Ileaf image, etc.) is a raster image format associated with the Interleaf document creation software.

## How to recognise it

An Interleaf image file begins with signature bytes `89 4F 50 53`.

Names other tools give it: `Interleaf image`, `Interleaf Image`, `Interleaf :iimg:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow plugin (third party) | reads, with conditions |
| netpbm leaftoppm | decodes the picture |
| leaftoppm | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm): ppmtoleaf, leaftoppm
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)

## Documentation

None found yet.

## Samples

- [dexvert samples: interleafImage](https://sembiance.com/fileFormatSamples/image/interleafImage/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Interleaf_image>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Interleaf_image), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [dexvert: `src/format/image/interleafImage.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/interleafImage.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 216
