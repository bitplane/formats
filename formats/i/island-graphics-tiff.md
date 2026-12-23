---
id: island-graphics-tiff
name: "Island Graphics TIFF"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Unix"]
developers: ["Island Graphics"]
first_released: "~1988"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Island Graphics TIFF"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples", "original software"]
---

# Island Graphics TIFF

Island Graphics TIFF is a variant of the [TIFF](../t/tiff.md) graphic format used by software from Island Graphics, which has been developing graphics software for Unix-type platforms since the 1980s. ([Islandsoft](https://web.archive.org/web/19970414170349/http://www.islandsoft.com/products.html) is an office software company that was spun off from Island Graphics.)

## How to recognise it

A [TIFF](../t/tiff.md) file with tags from 32953 to 32956.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| programs that read TIFF | should open the picture, but may ignore the extra tags; not checked |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [Header file noting the Island Graphics tag values](http://cran.r-project.org/bin/windows/extsoft/3.2/include/tiff.h)

## Samples

None recorded yet.

## Original software

None found yet.

## Related formats

- [TIFF](../t/tiff.md): the main format
- [IslandDraw](../i/islanddraw.md): a drawing program by the same makers

## Technical specification

What the ArchiveTeam wiki says:

### Tag values

The TIFF format uses tags identified by number. Tag numbers 32952 through 32956 are registered to Island Graphics for its own specialized use. These values are known:

- `TIFFTAG_REFPTS`			32953	Image reference points
- `TIFFTAG_REGIONTACKPOINT`		32954	Region-xform tack point
- `TIFFTAG_REGIONWARPCORNERS`	32955	Warp quadrilateral
- `TIFFTAG_REGIONAFFINE`		32956	Affine transformation mat

## Open questions and notes

It is a TIFF file with a few more tags, not a format of its own.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Island_Graphics_TIFF), CC0
