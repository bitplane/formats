---
id: mif-maxpaint
name: "MIF (MAXpaint)"
also_known_as: []
kinds: ["raster"]
extensions: ["mif"]
mime_types: []
platforms: ["MS-DOS"]
developers: ["Larry L. Athey", "BBS Utiliteez"]
first_released: "<=1998"
date_basis: "sourced"
registry_ids:
  just_solve: "MIF (MAXpaint)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["versions", "samples", "reverse engineering"]
---

# MIF (MAXpaint)

Pictures from MAXpaint, a paint program for DOS by Larry L. Athey and BBS Utiliteez. A file is a [PCX](../p/pcx.md) picture packed once more with PKWARE's Implode method.

## How to recognise it

Files probably begin with `00 06 14 14 08 80`. This is worked out on the ArchiveTeam wiki from how PCX files begin, and is not certain. The extension is `.mif`, which several other formats use too.

## Versions and variants

None recorded yet.

## What opens it

No open reader was found.

| Program | What it does |
|---|---|
| MAXpaint, VIEW.EXE | the original programs |

## Documentation

- [MIF (MAXpaint)](https://fileformats.archiveteam.org/wiki/MIF_(MAXpaint)) on the ArchiveTeam wiki, the only description
- [The maker's website in 1999](https://web.archive.org/web/19990424123621/http://www.maxgfx.com/index.htm) (archived copy)

## Samples

None recorded yet.

## Original software

- [MAXpaint 2.10](http://cd.textfiles.com/thebbsorg/max_files/mxp_v210.rar): writes the format
- [VIEW.EXE 2.10](http://cd.textfiles.com/thebbsorg/max_files/view_210.rar): only shows pictures

## Related formats

- [PCX](../p/pcx.md): what is inside

## Technical specification

Unpack the whole file with PKWARE DCL "explode". The result is an ordinary PCX file.

## Open questions and notes

- Since both steps are well known, a reader would be easy to write.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/MIF_(MAXpaint)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MIF_(MAXpaint)), CC0
- <http://fileformats.archiveteam.org/wiki/MIF_(MAXpaint)>
