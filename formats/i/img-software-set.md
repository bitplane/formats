---
id: img-software-set
name: "Img Software Set"
also_known_as: []
kinds: ["raster"]
extensions: ["p", "a", "r", "g", "b"]
mime_types: []
platforms: []
developers: []
first_released: "<=1989"
date_basis: "sourced"
registry_ids:
  just_solve: "Img Software Set"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["versions", "specification", "samples"]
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

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| netpbm imgtoppm | decodes the picture: "Img-whatnot" files |
| Img Software Set 1.3 (source) | separate converter: the original toolkit |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm): imgtoppm
- [Img Software Set, Version 1.3](https://discmaster.textfiles.com/browse/29292/2014.06.x.org.tar/x.org/R5contrib/img_1.3.tar.Z)
- [Img Software Set, Version 1.2](https://stuff.mit.edu/afs/athena/project/visual/phils/src/img/img_1.2.tar.Z)

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

None recorded yet.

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
- <https://discmaster.textfiles.com/browse/29292/2014.06.x.org.tar/x.org/R5contrib/img_1.3.tar.Z>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 211
