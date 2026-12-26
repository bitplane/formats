---
id: lwuit-resource
name: "LWUIT resource file"
also_known_as: ["Lightweight UI Toolkit resource", "Codename One resource", "RES"]
kinds: ["document, catalogue or container", "raster", "animation"]
extensions: ["res"]
mime_types: []
platforms: ["Java ME", "Java"]
developers: ["Oracle"]
first_released: "<=2010"
date_basis: "sourced limit: the date of the published specification (June 2010)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples", "first release"]
---

# LWUIT resource file

A container for the pictures, moving pictures, fonts, themes and translated texts of a program made with LWUIT, a toolkit for small Java devices. Codename One, a later toolkit, reads and extends it.

## How to recognise it

There is no fixed mark. The first 2 bytes are the number of parts, high byte first, and byte 2 is 0xFF, the kind of the first part, which must be the head. Files older than the specification have no head.

## Versions and variants

| Version | Difference |
|---|---|
| without a head | older kinds of parts. Codename One still reads them |
| 1.2 | the specification of June 2010 |
| later | Codename One adds more kinds of parts and pictures, below. From minor version 4 on, a PNG or JPEG picture is followed by its width, height and a mark for "not transparent" |

## What opens it

| Program | What it does |
|---|---|
| Codename One | reads the files in its library |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Lightweight UI Toolkit Resource File Specification](https://docs.oracle.com/javame/dev-tools/lwuit-1.4/BinaryResourceFileSpec.pdf), by Oracle, describes version 1.2 in full.
- [Resources.java](https://github.com/codenameone/CodenameOne/blob/b8555b3ce231e9a68b38aad73f75b2ed4630bc2a/CodenameOne/src/com/codename1/ui/util/Resources.java) of Codename One is a second reader and shows what was added later.

## Samples

None recorded yet.

## Original software

LWUIT and its Resource Editor.

## Related formats

- [PNG](../p/png.md), [JPEG](../j/jpeg.md) and [Scalable Vector Graphics](../s/scalable-vector-graphics.md) can lie inside.
- [Windows compiled resource file (RES)](../w/windows-res.md) and [Qt binary resource file](../q/qt-binary-resource.md) share the idea, not the layout.

## Technical specification

All numbers are high byte first. A "text" is the kind that Java's `writeUTF` makes: 2 bytes of length, then the characters.

**The file**

2 bytes with the number of parts, then the parts. Each part has:

| Size | Field |
|---|---|
| 1 | kind |
| text | name |
| … | data |

No length is stored, so a reader has to understand every part to find the next.

| Kind | Content |
|---|---|
| 0xFF | head: its size, major version, minor version, number of notes (2 bytes each), then the notes as texts |
| 0xFD | picture |
| 0xFC | font |
| 0xF2 | theme |
| 0xF9 | translated texts |
| 0xFA | other data: 4 bytes of length, then the data |
| 0xEE, 0xFE | Codename One only: a screen layout, and the mark of a file protected with a password |

**Pictures**

The first byte of a picture says which kind it is.

| Byte | Kind | Data |
|---|---|---|
| 0xF1 | PNG | 4 bytes of length, the file |
| 0xF2 | JPEG | the same |
| 0xF3 | with a palette | below |
| 0xF4 | moving picture | below |
| 0xF5 | SVG | length and file, an address for its parts, 1 byte "moving", two 4-byte fractions, length and file of a picture to use instead |
| 0xF6 | Codename One: one picture in several sizes | number of sizes, then screen density and length of each, 4 bytes each, then the files |
| 0xF7 | Codename One: SVG with such a set of pictures | |

**Picture with a palette**

| Size | Field |
|---|---|
| 1 | number of colours. 0 means 256 |
| 4 each | colours |
| 2 | width |
| 2 | height |
| width × height | one byte for each pixel |

**Moving picture**

| Size | Field |
|---|---|
| 1 and 4 each | palette, as above |
| 2, 2 | width, height |
| 1 | number of pictures |
| 4 | time of the whole |
| 1 | repeat |
| width × height | the first picture |

Each further picture has a time (4 bytes) and a byte that says whether it is whole. A whole one is width × height bytes. Otherwise there is a byte "draw the one before first", then the rows that changed: the number of the row in 2 bytes and a full row of pixels, until a row number of −1.

**Fonts**

A font starts with one byte that describes a font of the system: 32 fixed width, 64 variable width, 1 bold, 2 italic, 8 small, 16 large. Then come three optional parts, each after a byte that says if it is there:

1. a TrueType file with its length in 4 bytes
2. the name of a font
3. a picture font: a picture as above, the number of characters (2 bytes), for each the left edge in the picture (2 bytes), for each the width (1 byte), the characters as a text, and a byte with a hint for drawing

The letters are painted in shades of red. The program turns them into the colour it needs.

**Theme**

2 bytes with the number of entries. Each has a name such as `Button.bgColor` and a value whose kind follows from the name: a colour, a font, a spacing, an opacity, a background or a border. Backgrounds and borders name pictures by the names of their parts.

## Open questions and notes

- The specification puts the byte for a TrueType font before the name of a font. Codename One's code reads no TrueType part at this place in any version.
- The order of opacity, red, green and blue in the 4-byte colours is not stated in the specification.
- Codename One reads no picture of the kind 0xF4 any more, and has its own kind 0xEF for moving pictures. It was not followed.
- The specification has two tables for a picture font. The second adds the name of the font it was made from. Which of them real files follow was not tested.

## Sources

- [Lightweight UI Toolkit Resource File Specification](https://docs.oracle.com/javame/dev-tools/lwuit-1.4/BinaryResourceFileSpec.pdf)
- [Codename One: Resources.java](https://github.com/codenameone/CodenameOne/blob/b8555b3ce231e9a68b38aad73f75b2ed4630bc2a/CodenameOne/src/com/codename1/ui/util/Resources.java)
