---
id: fra-fractint
name: "FRA (Fractint)"
also_known_as: []
kinds: ["raster"]
extensions: ["fra"]
mime_types: []
platforms: ["DOS"]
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
status: researched
needs: ["specification", "samples"]
---

# FRA (Fractint)

Fractint is a computer program that generates images of fractals. From version 5 through version 13, it saved images in a nonstandard extension of [GIF](../g/gif.md) format which we'll call FRA.

FRA files are standard GIF 87a files, except that they have additional fractal parameter data appended after what would ordinarily be the end of the file. They are compatible with most, but possibly not all, GIF viewers.

Later versions of Fractint use standard GIF 89a format, with fractal parameters stored in a GIF "application extension".

## How to recognise it

Not recorded yet.

## Versions and variants

Fractint versions 5 to 13 wrote this format. Later versions keep the settings in a normal GIF89a "application extension".

## What opens it

| Program | What it does |
|---|---|
| any GIF reader | shows the picture; the settings are ignored |
| Fractint | original program: reads the settings too |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Fractint web site](http://www.fractint.org/)
- [Fractint GIF Save File Format](http://www.nahee.com/spanky/www/fractint/gif_format.html): the address no longer works

## Samples

None recorded yet.

## Original software

- [Fractint](http://www.fractint.org/), DOS, free

## Related formats

- [GIF](../g/gif.md)

## Technical specification

A normal GIF87a file with the settings of the fractal added after the end.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/FRA_(Fractint)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/FRA_(Fractint)), CC0
