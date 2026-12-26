---
id: epcl-card-printer-language
name: "EPCL (Eltron card printer language)"
also_known_as: ["Eltron Printer Command Language"]
kinds: ["document, catalogue or container"]
extensions: []
mime_types: []
platforms: ["Eltron and Zebra card printers"]
developers: ["Eltron", "Zebra Technologies"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "documentation"]
---

# EPCL (Eltron card printer language)

A language for printers that print plastic cards, by Eltron, now Zebra. It places text, lines, bar codes and bitmaps on a card, and colour pictures as separate yellow, magenta, cyan and black parts.

## How to recognise it

Commands start with the byte 1B (hex) and end with 0D. Examples are `ESC G 200 200 0 2 15 1` and `ESC GS 0 32 ...`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Eltron and Zebra card printers | print the data |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [EPCL Programmer's Guide](https://archive.org/details/p110_720_programming_2), Zebra Technologies, 980415-001 Rev. D, at the Internet Archive: all the commands. No copy at the maker was found.
- [Undocumented Printing](http://web.archive.org/web/2015id_/http://www.undocprint.org/formats/page_description_languages), archived: names the language and its makers

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [EPL (Eltron Programming Language)](../e/epl-eltron-programming-language.md): the language of the label printers

## Technical specification

From the EPCL Programmer's Guide. A command is the byte 1B, one to seven letters, and numbers in ASCII with a space between them. It ends with 0D; a 0A after that is ignored. Inside data the bytes 1B, 0D and 5B must have the byte 5B (`[`) in front of them.

**Bitmap in black or varnish**: first `G x y mode height width how`, then the data with `Z` (the whole bitmap) or `O` (one line for each command). `vG`, `vZ` and `vO` do the same for the varnish.

- *x* and *y* are the place in dots.
- *mode*: 0 plain bytes, 2 packed bytes; add 1 for a check byte at the end, which is all the data bytes combined with XOR. Add 10 to give the height in dots and not in bytes.
- *height* counts along the print head, 8 dots to a byte. *width* is the number of lines across the card.
- *how*: 0 clears the area and loads the bitmap reversed, 1 clears the area and loads it, 2 adds it to what is there.
- The data follows `Z` or `O` with no space.

The data goes along the short side of the card. The card picture is built from bottom to top and from left to right.

**Colour**: `PS colour mode data` fills the whole card for one colour. `GS colour mode x y width height data` fills a part.

- *colour*: 0 yellow, 1 magenta, 2 cyan, 3 black by dye.
- *mode*: 32 plain bytes with 256 levels, 30 packed bytes with 32 levels (00–1F).
- One byte is one dot.

**Packing**: a byte with the highest bit set gives a count of 1–127 in its low 7 bits; the next byte is written that many times. A byte with the highest bit clear gives the number of plain bytes that follow, at most 31. Packed data must start with a byte that has the highest bit set.

## Open questions and notes

- The guide says that the height in the `GS` command is in bytes, though one byte is one dot there.

## Sources

- Date: no source
- [Undocumented Printing](http://web.archive.org/web/2015id_/http://www.undocprint.org/formats/page_description_languages)
