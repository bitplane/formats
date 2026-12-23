---
id: img-software-set
name: "Img Software Set"
also_known_as: []
kinds: ["raster"]
extensions: ["p", "a", "r", "g", "b"]
mime_types: []
platforms: ["Unix"]
developers: ["Paul Raveling"]
first_released: "<=1989"
date_basis: "sourced"
registry_ids:
  just_solve: "Img Software Set"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["specification", "samples"]
---

# Img Software Set

Img Software Set is an image processing toolkit developed by Paul Raveling. It has a native image format, which often uses multiple files per image.

- .p: Colormapped image
- .a: Image attributes
- .r, .g, .b: Red, green, blue components

Image files may be [compressed](https://fileformats.archiveteam.org/wiki/compress), and have an extra .Z extension.

It seems that this software, or an earlier manifestation of it, was also called the Img-whatnot toolkit. We have not been able to confirm or explain this name.

## How to recognise it

At least some files begin with ASCII "`SCMI`".

Files contain segments tagged with "`AT`", "`CM`", and "`PD`".

## Versions and variants

Versions 1.2 and 1.3 of the toolkit are known.

## What opens it

| Program | What it does |
|---|---|
| Netpbm `imgtoppm` | decodes the picture |
| XnView | named in its format list, depth unknown |
| Img Software Set | the original toolkit |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Netpbm: imgtoppm](https://netpbm.sourceforge.net/doc/imgtoppm.html)

## Samples

None recorded yet.

## Original software

- Img Software Set 1.2, once at MIT; the address was not checked
- [Img Software Set, Version 1.3](https://discmaster.textfiles.com/browse/29292/2014.06.x.org.tar/x.org/R5contrib/img_1.3.tar.Z) on DiscMaster, from the ArchiveTeam wiki; not checked

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Img_Software_Set>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Img_Software_Set), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html), line 289
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 211
- [Netpbm: imgtoppm](https://netpbm.sourceforge.net/doc/imgtoppm.html)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Img Software Set bitmap)
