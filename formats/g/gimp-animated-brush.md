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
status: draft
needs: ["date", "versions", "specification"]
---

# GIMP Animated Brush

GIMP Animated Brush is one of the formats used by the [GIMP](https://fileformats.archiveteam.org/wiki/GIMP) image editor to store a brush or texture. It appears to be a wrapper format for multiple encapsulated [GIMP Brush](../g/gimp-brush.md) files. Despite its name, it would be a stretch to consider it to be an animation format.

## How to recognise it

Names other tools give it: `GIMP animated brush data`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| GIMP | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [GIMP](https://fileformats.archiveteam.org/wiki/GIMP)

## Documentation

None found yet.

## Samples

- [dexvert samples: gimpAnimatedBrush](https://sembiance.com/fileFormatSamples/image/gimpAnimatedBrush/)

## Original software

None recorded yet.

## Related formats

- [GIMP Brush](../g/gimp-brush.md)
- [GIMP](https://fileformats.archiveteam.org/wiki/GIMP)

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

A .gih file apparently begins with a plain text header. The first line contains the brush name. The second begins with the bits/pixel(?), then a space, then a space-separated list of attributes (such as "ncells:", "cellwidth:", "cols:").

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/GIMP>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GIMP_Animated_Brush), CC0
- [dexvert: `src/format/image/gimpAnimatedBrush.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/gimpAnimatedBrush.js)
