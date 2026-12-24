---
id: aseprite
name: "Aseprite"
also_known_as: ["ASE", "Allegro Sprite Editor"]
kinds: ["animation"]
extensions: ["ase", "aseprite"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["David Capello"]
first_released: "~2001"
date_basis: "estimate, with a sourced limit of >=2001"
registry_ids:
  just_solve: "Aseprite"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["aseprite"]
opened_by: "library"
status: researched
needs: ["samples"]
---

# Aseprite

Pixel drawings and animations with frames and layers, saved by Aseprite. The program was first released in 2001 as Allegro Sprite Editor.

## How to recognise it

Bytes 4 and 5 are `E0 A5`. The header is 128 bytes long, and `FA F1` follows at offset 132. The extensions are `.aseprite` and `.ase`. Adobe's colour swatch files also use `.ase`.

## Versions and variants

The format has no version number in the header. Its description lists the changes; for example, Aseprite 1.1 still wrote the old palette part beside the new one.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes |
| abydosconvert | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [Aseprite](https://www.aseprite.org/)

## Documentation

- [Aseprite: file format specification](https://github.com/aseprite/aseprite/blob/a42748c7b79641a45c4356285678be1a73c21e68/docs/ase-file-specs.md), kept up to date by the makers

## Samples

- [dexvert samples: aseprite](https://sembiance.com/fileFormatSamples/image/aseprite/)

## Original software

None recorded yet.

## Related formats

- [FLI/FLC](../f/fli-flc.md): the header and the division into frames and parts come from this format
- [Adobe Swatch Exchange](../a/adobe-swatch-exchange.md): palettes with the same ending `.ase`

## Technical specification

From the makers' specification. Numbers are little-endian.

| Offset | Size | Content |
|---|---|---|
| 0 | 4 | file size |
| 4 | 2 | `A5E0` as a number |
| 6 | 2 | number of frames |
| 8 | 4 | width and height |
| 12 | 2 | bits per pixel: 32 for colour with transparency, 16 for grey with transparency, 8 for a palette |
| 14 | 4 | flags |
| 28 | 1 | the transparent palette colour |
| 32 | 2 | number of colours; 0 means 256 |

Each frame has a 16-byte header: its length with the header (4 bytes), `F1FA` (2), the number of parts in old files (2), its duration in milliseconds (2), two empty bytes, and the number of parts (4; if this is 0, the old one counts). A part has a length (4 bytes, counting these 6 bytes too) and a type (2 bytes). There are types for layers, for the pictures in them (packed with zlib), palettes, tags and other things.

A picture is a part of type `2005` (hex): number of the layer (2 bytes), x and y (2 each, with a sign), opacity (1), kind (2: 0 plain, 1 the same as in another frame, 2 packed, 3 packed tiles), order (2), 5 empty bytes. Kinds 0 and 2 go on with width and height (2 each) and the pixels, from the top row down without filling: red, green, blue, alpha, or grey value and alpha, or a palette number.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Aseprite>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Aseprite), CC0
- [dexvert: `src/format/image/aseprite.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/aseprite.js)
- [Aseprite: file format specification](https://github.com/aseprite/aseprite/blob/a42748c7b79641a45c4356285678be1a73c21e68/docs/ase-file-specs.md)
