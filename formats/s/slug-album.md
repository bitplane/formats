---
id: slug-album
name: "Slug font and vector graphics album"
also_known_as: ["Slug"]
kinds: ["vector", "font"]
extensions: ["slug"]
mime_types: []
platforms: []
developers: ["Terathon Software"]
first_released: "<=2017"
date_basis: "sourced limit: the copyright line of the manual starts in 2017"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples", "second reader"]
---

# Slug font and vector graphics album

Letters, icons and drawings prepared for a graphics card. The Slug library draws curves directly in the shader, without making a bitmap first, and reads these files, which hold the curves as two compressed textures. A file is either a font or an "album" of icons and pictures; both have the ending `.slug`.

## How to recognise it

The files start with the bytes `guls` (the word "slug" as a little-endian 32-bit number). Then comes the version of Slug that wrote the file and, at offset 8, the kind: `fnt` for a font, `alb` for an album. This is from TrID; the manual calls the first field only "an internal signature".

## Versions and variants

- **Font**, made from a TrueType or OpenType file with the tool `slugfont`. One file can hold several fonts
- **Album**, made from an SVG or OpenVEX file with the tool `slugicon`. It always holds one album, with icons (one colour or several) or pictures (fills, strokes and gradients)
- Version 7.0 changed both: since then they begin with the same header, and the band texture has two channels instead of four
- Both tools can leave the output uncompressed

## What opens it

| Program | What it does |
|---|---|
| [Slug](https://sluglibrary.com/) | the commercial library that the format belongs to |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Slug User Manual](https://sluglibrary.com/SlugManual.pdf), version 7.6, by Terathon Software. It describes the structures at the start of the file; most of the rest is meant for the library only

## Samples

None recorded yet.

## Original software

The tools `slugfont` and `slugicon`, which come with the Slug library.

## Related formats

- [SVG](../s/scalable-vector-graphics.md), from which albums are made

## Technical specification

This follows the manual for version 7.6. It gives the fields of each structure in order, with their types, but no table of offsets, and no description of the compression. Numbers are taken to be little-endian because of the signature.

**File header**, at the first byte:

| Type | Content |
|---|---|
| uint32 | signature |
| uint32 | version of Slug that made the file |
| uint32 | kind: font or album |
| uint32 | number of resources; can be more than 1 for fonts, always 1 for albums |
| texture type | format of the curve texture: 16-bit or 32-bit floating point |
| two integers | size of the curve texture |
| uint32 | compression of the curve texture |
| uint32 | size of the compressed curve texture in bytes |
| int32 | where it is, in bytes from the start of this header |
| texture type | format of the band texture, always 16-bit unsigned |
| two integers | size of the band texture |
| uint32 | compression of the band texture |
| uint32 | size of the compressed band texture in bytes |
| int32 | where it is, in bytes from the start of this header |

The **curve texture** has four channels and holds the control points of quadratic Bézier curves. The **band texture** has two channels and says which curves cross each of up to 32 horizontal and vertical bands of a shape, so that the shader needs to look at only a few curves for each pixel. Both textures are at the end of the file.

**Album header**, six int32 values: number of icons, offset of the icon table, number of pictures, offset of the picture table, and the offsets of the vertices and triangles that are used for strokes.

- An icon entry is 96 bytes long. It has flags (made of straight lines only; more than one colour), the kind of gradient, and the place in the band texture where its colours begin
- A picture entry has flags (straight fills, strokes, gradients), the box of the canvas, the box around everything drawn, the number of icons it is made of, and the offset of the table of these parts

**Font header**: number of entries and offset of a table of key data; number of pages of 256 characters, a table with one signed 16-bit number for each page (−1 means a page without glyphs) and a table of 256 32-bit glyph numbers for each page that is used; number of glyphs; and offsets of the tables for glyphs, contours, colour layers, accents, kerning, sequences, alternates and caret positions. An offset of 0 means that the font has no such table.

## Open questions and notes

- The compression of the textures isn't described. TrID finds the letters `PMOC` ("COMP" backwards) at offset 44 of files of version 7.6, which doesn't match the place of a compression field when the fields above are simply added up. So the exact offsets are left out here
- How files before version 7.0 begin is not known

## Sources

- [Slug User Manual](https://sluglibrary.com/SlugManual.pdf)
