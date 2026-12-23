---
id: fra-fractint
name: "FRA (Fractint)"
also_known_as: []
kinds: ["raster"]
extensions: ["fra"]
mime_types: []
platforms: []
developers: []
first_released: "~1989"
date_basis: "sourced"
registry_ids:
  just_solve: "FRA (Fractint)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["versions", "specification", "samples"]
---

# FRA (Fractint)

Fractint is a computer program that generates images of fractals. From version 5 through version 13, it saved images in a nonstandard extension of [GIF](../g/gif.md) format which we'll call FRA.

FRA files are standard GIF 87a files, except that they have additional fractal parameter data appended after what would ordinarily be the end of the file. They are compatible with most, but possibly not all, GIF viewers.

Later versions of Fractint use standard GIF 89a format, with fractal parameters stored in a GIF "application extension".

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| any GIF reader | decodes the picture: an ordinary GIF87a or GIF89a with Fractint data added |

This comes from reasoning only. No files have been opened to test it.

## Documentation

### More links

- [Fractint GIF Save File Format](http://www.nahee.com/spanky/www/fractint/gif_format.html)
- [Fractint web site](http://www.fractint.org/)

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

- Date: <http://fileformats.archiveteam.org/wiki/FRA_(Fractint)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/FRA_(Fractint)), CC0
