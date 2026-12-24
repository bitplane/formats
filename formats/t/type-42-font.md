---
id: type-42-font
name: "Type 42 font"
also_known_as: ["T42"]
kinds: ["vector"]
extensions: ["t42"]
mime_types: []
platforms: ["PostScript"]
developers: ["Adobe"]
first_released: "<=1998"
date_basis: "sourced limit: the date of Adobe's Technical Note 5012, 31 July 1998"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool; library"
status: researched
needs: ["date", "samples"]
---

# Type 42 font

A TrueType font packed into PostScript, so that a printer with a TrueType reader can use it without turning the outlines into another form. The file is a PostScript program that makes one font dictionary. The parts of the TrueType file are in it as strings.

## How to recognise it

The first line begins with `%!PS-TrueTypeFont`. After it Adobe's note wants the version of TrueType and the revision of the maker, with hyphens between them. The dictionary has `/FontType 42`.

## Versions and variants

- **Simple font**: 256 characters at most, chosen by their names
- **CID form**: for large sets such as Japanese, with `/CIDFontType 2`; the letters are chosen by number
- **Incremental form**: the letters stand in a dictionary or array `GlyphDirectory` instead of the string, so that a program can add letters later

The strings may be hexadecimal or binary, but not both in one file.

## What opens it

| Program | What it does |
|---|---|
| [FreeType](https://freetype.org/) (C) | draws the letters; doesn't read the CID form |
| [FontForge](https://fontforge.org/) (C) | writes the format |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Adobe, [The Type 42 Font Format Specification, Technical Note 5012](https://adobe-type-tools.github.io/font-tech-notes/pdfs/5012.Type42_Spec.pdf): the whole format
- FreeType, [`t42parse.c`](https://github.com/freetype/freetype/blob/84255ea20269cfc0f92fd15cdfcd8afa1e7e9c8c/src/type42/t42parse.c): a reader
- FontForge, [`dumppfa.c`](https://github.com/fontforge/fontforge/blob/eeab715407695a209804c3916bc9c443ff83f9f1/fontforge/dumppfa.c): a writer, the function `dumptype42`

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PostScript Type 1 font](../p/postscript-type-1-font.md): PostScript's own outline fonts
- [OpenType and TrueType font](../o/opentype-font.md): the family of files that is packed inside
- [Compact Font Format (CFF)](../c/compact-font-format.md), [F3 font](../f/f3-font.md)

## Technical specification

From Adobe's note. After the first line there may be a remark `%%VMusage:` with two numbers: the smallest and largest memory the font needs. Then the dictionary is built:

| Key | Meaning |
|---|---|
| `FontType` | 42 |
| `FontMatrix` | usually `[1 0 0 1 0 0]`, because TrueType outlines are scaled to a size of 1 already |
| `FontName`, `FontInfo` | the name, and a dictionary with more names |
| `Encoding` | 256 names, one for each code |
| `FontBBox` | the box that holds all letters |
| `UniqueID`, `XUID` | numbers for the printer's store of drawn letters |
| `PaintType` | 0 filled, 2 outline; with `StrokeWidth` |
| `Metrics`, `Metrics2`, `CDevProc` | other widths than those of the TrueType font, optional |
| `CharStrings` | for each name the number of the letter in the TrueType font; `.notdef` must be there |
| `sfnts` | the TrueType file, as an array of strings |

**The strings.** Joined together, those in `sfnts` are one TrueType file. Each string has 65535 bytes at most. It has to end at the border of a table, or inside the table `glyf` at the border of a letter. Each has an even number of bytes of the font plus one more byte with the value 0, which the interpreter ignores. So the length of a string is odd.

- Hexadecimal: `<`, two digits for each byte, `>`
- Binary: the number of bytes, the name of a procedure such as `RD`, exactly one space, then the bytes

Needed tables are `head`, `hhea`, `hmtx`, `loca`, `glyf`, `prep`, `fpgm`, `cvt ` and `maxp`. For vertical writing `vhea` and `vmtx` come in addition. The interpreter doesn't look at `cmap`: `CharStrings` does its work.

**CID form.** `CIDMap` leads from the number of a character to the number of the letter. It may be a string or an array of strings with `GDBytes` bytes for each entry, high byte first, a dictionary, or a single number that is added.

**`GlyphDirectory`.** It gives the description of each letter as a string. The TrueType file then has an empty table `gdir` in place of `loca` and `glyf`. With `MetricsCount` 2 or 4, each description has 4 or 8 bytes of measures in front.

## Open questions and notes

- FreeType compares the first 17 characters, `%!PS-TrueTypeFont`, and refuses the file if they are different. FontForge writes only these 17.
- FreeType drops the last byte of a string if the length is odd and the byte is 0.
- FreeType also takes `CharStrings` with names in brackets, `(name) cvn`, as the music program LilyPond writes them.
- For the CID form FontForge writes `/FontType 11`. A remark in its source says that the PostScript Language Reference asks for 11 and Adobe's note for 42.
- The text of the note wants the numbers of `FontBBox` divided by the size of the em square, but its example has them undivided.

## Sources

- [Adobe Technical Note 5012](https://adobe-type-tools.github.io/font-tech-notes/pdfs/5012.Type42_Spec.pdf)
- [FreeType, `t42parse.c`](https://github.com/freetype/freetype/blob/84255ea20269cfc0f92fd15cdfcd8afa1e7e9c8c/src/type42/t42parse.c)
- [FontForge, `dumppfa.c`](https://github.com/fontforge/fontforge/blob/eeab715407695a209804c3916bc9c443ff83f9f1/fontforge/dumppfa.c)
