---
id: sxz
name: "Sxz"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: []
developers: []
first_released: "2014"
date_basis: "sourced: first published on GitHub"
registry_ids:
  just_solve: "Sxz"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["specification"]
---

# Sxz

Sxz is a hybrid vector/raster image format intended for non-photographic images, allowing for non-rectangular shapes and holes. There is a JavaScript decoder which permits it to be used on the web even though it's not natively supported in browsers.

## How to recognise it

A Sxz files start with bytes `53 58 5A`, or "`Sxz`" in [ASCII](https://fileformats.archiveteam.org/wiki/ASCII).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| DarkLilac/Sxz | the original; reads and writes in C#, and reads in JavaScript |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [GitHub project](https://github.com/DarkLilac/Sxz)

## Samples

- The `Polyfill` folder of [the project](https://github.com/DarkLilac/Sxz) has demo pages with pictures

## Original software

- [Sxz Reference Implementation](https://github.com/DarkLilac/Sxz), free software

## Related formats

[PNG](../p/png.md) was the model, says its author.

## Technical specification

A picture has one or more frames, and each frame has one or more chunks. Pixels are numbers that point into a palette, and a picture can have several palettes. The format has no packing of its own; it relies on something like gzip. The exact layout is not written down apart from the source code.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://github.com/DarkLilac/Sxz>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Sxz), CC0
- <https://github.com/DarkLilac/Sxz>
- <https://raw.githubusercontent.com/DarkLilac/Sxz/master/README.md>
