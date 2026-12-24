---
id: tinyfnt
name: ".NET Micro Framework TinyFont"
also_known_as: ["TinyFont"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["tinyfnt"]
mime_types: []
platforms: [".NET Micro Framework"]
developers: ["Microsoft"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# .NET Micro Framework TinyFont

Fonts for small devices that run Microsoft's .NET Micro Framework. All letters stand side by side in one low picture. The program `TFConvert` makes the file from a text (`.fntdef`) that names a Windows font and the letters wanted.

## How to recognise it

`A8 B0 95 F9`

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [TinyFont Tools](https://github.com/miloush/Terka.TinyFonts/blob/cad6be437560aaba25f3465bcb03c87d1364b8cb/README.md) (C#) | reads and writes them; it has its own `TFConvert` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [TinyFont Tools: folders `Tiny Font`](https://github.com/miloush/Terka.TinyFonts/tree/cad6be437560aaba25f3465bcb03c87d1364b8cb/TinyFontBuilder/Tiny%20Font) and [`Tiny Resources`](https://github.com/miloush/Terka.TinyFonts/tree/cad6be437560aaba25f3465bcb03c87d1364b8cb/TinyFontBuilder/Tiny%20Resources), source of a reader and writer

## Samples

None recorded yet.

## Original software

- [TinyFont Tools](https://github.com/miloush/Terka.TinyFonts/blob/cad6be437560aaba25f3465bcb03c87d1364b8cb/README.md)

## Related formats

- [Macintosh bitmap font (FONT and NFNT)](../m/mac-nfnt-font.md): also a font in one long picture

## Technical specification

From the source of TinyFont Tools. Numbers have the low byte first.

The file is a list of resources, as programs for the .NET Micro Framework have them:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `A8 B0 95 F9` |
| 4 | 4 | version, 2 |
| 8 | 4 | length of this header, 20 |
| 12 | 4 | length of the header of a resource, 8 |
| 16 | 4 | number of resources |
| 20 | 2 | number of the resource |
| 22 | 1 | its kind |
| 23 | 1 | flags |
| 24 | 4 | length of the font |
| 28 | | font |

**Font**, counted from its start:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | height |
| 2 | 2 | empty rows above the picture |
| 4 | 2 | rows above the baseline |
| 6 | 2 | rows below it |
| 8 | 4 | space inside and between lines |
| 12 | 4 | average and largest width |
| 16 | 2 | number of ranges |
| 18 | 2 | number of characters |
| 20 | 2 | style: 1 bold, 2 italic, 4 underlined, 8 has more data |
| 22 | 2 | number of extra parts at the end |
| 24 | 8 | width and height of the picture |
| 32 | 2 | flags |
| 34 | 1 | bits for each pixel |
| 35 | 1 | kind of picture |
| 36 | | ranges, characters, picture |

**Ranges**, 12 bytes each: number of the range's first character in the list below, 4 bytes; first and last Unicode character, 2 bytes each; the column in the picture where it begins, 4 bytes.

**Characters**, 4 bytes each: column, counted from that of the range, 2 bytes; space on the left and on the right, 1 byte each, signed.

Both lists have one entry more than their number says. It marks the end of the last one.

**Picture.** Rows from the top, each filled up to 4 bytes. The lowest bit of a byte is the left pixel.

With flag 8 there are more parts, for soft edges and for characters above 65,535.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [TinyFont Tools: folders `Tiny Font`](https://github.com/miloush/Terka.TinyFonts/tree/cad6be437560aaba25f3465bcb03c87d1364b8cb/TinyFontBuilder/Tiny%20Font)
- [`Tiny Resources`](https://github.com/miloush/Terka.TinyFonts/tree/cad6be437560aaba25f3465bcb03c87d1364b8cb/TinyFontBuilder/Tiny%20Resources)
