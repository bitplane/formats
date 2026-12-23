---
id: gimp-animated-brush
name: "GIMP Animated Brush"
also_known_as: []
kinds: ["raster"]
extensions: ["gih"]
mime_types: []
platforms: []
developers: []
first_released: "~1999"
date_basis: "estimate, with a sourced limit of >=1996"
registry_ids:
  just_solve: "GIMP Animated Brush"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["gimpAnimatedBrush"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# GIMP Animated Brush

A file with several brushes for the picture editor [GIMP](https://www.gimp.org/). GIMP calls it an "image pipe".

## How to recognise it

Extension `.gih`. There is no signature; the file begins with a name as text.

Names other tools give it: `GIMP animated brush data`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| GIMP | original program: reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GIMP Image Pipe Format](https://developer.gimp.org/core/standards/gih/), GIMP's own description

## Samples

- [dexvert samples: gimpAnimatedBrush](https://sembiance.com/fileFormatSamples/image/gimpAnimatedBrush/)

## Original software

- [GIMP](https://www.gimp.org/), open source; writes the format

## Related formats

- [GIMP Brush](../g/gimp-brush.md): the brushes inside

## Technical specification

What the ArchiveTeam wiki says:

### Format

A .gih file apparently begins with a plain text header. The first line contains the brush name. The second begins with the bits/pixel(?), then a space, then a space-separated list of attributes (such as "ncells:", "cellwidth:", "cols:").

From GIMP's description: the text header is followed by complete brush files, one after the other.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/GIMP>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GIMP_Animated_Brush), CC0
- [dexvert: `src/format/image/gimpAnimatedBrush.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/gimpAnimatedBrush.js)
- [GIMP Image Pipe Format](https://developer.gimp.org/core/standards/gih/)
