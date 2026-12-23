---
id: empty-picture
name: "Empty Picture"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["DOS"]
developers: ["Robert Wallingford"]
first_released: "1997"
date_basis: "sourced"
registry_ids:
  just_solve: "Empty Picture"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# Empty Picture

Empty Picture (long name: Wallingford EMPTY PICTURE System) by Robert Wallingford is a DOS program that hides the content of any [GIF](../g/gif.md) by making it look like a single solid color.

It stores a copy of the color palette at the end of the file, after the trailer, formatted like a "comment extension." It then overwrites the original color palette so every color is the same.

## How to recognise it

A GIF file. TrID's definition, from 6 files, looks for the text `THE EMPTY PICTURE SYSTEM`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| any GIF reader | shows one solid colour, because the palette has been overwritten |
| Empty Picture (DOS) | original program: hides pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [Homepage (archived)](https://web.archive.org/web/20000901044635/http://www.crtelco.com/~robertw/)
  - [Software](https://web.archive.org/web/20000901044635/http://www.crtelco.com/~robertw/emptypic.zip)
  - [Sample file](https://web.archive.org/web/20000819042615im_/http://www.crtelco.com/~robertw/bgrw1.gif) (borderline NSFW)

## Samples

- [bgrw1.gif](https://web.archive.org/web/20000819042615im_/http://www.crtelco.com/~robertw/bgrw1.gif) (borderline NSFW)

## Original software

- [emptypic.zip](https://web.archive.org/web/20000901044635/http://www.crtelco.com/~robertw/emptypic.zip), DOS

## Related formats

- [GIF](../g/gif.md): the format it hides

## Technical specification

A normal GIF in which every palette colour is the same. The real palette is kept after the end of the picture, in the form of a GIF comment.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Empty_Picture>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Empty_Picture), CC0
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (GIF bitmap (hidden by Empty Picture))
