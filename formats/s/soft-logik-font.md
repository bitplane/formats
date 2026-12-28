---
id: soft-logik-font
name: "Soft-Logik font (PageStream)"
also_known_as: ["DMF", "PageStream font"]
kinds: ["vector", "game graphics, sprite or bitmap font"]
extensions: ["dmf", "fm"]
mime_types: []
platforms: ["Amiga", "Atari ST"]
developers: ["Soft-Logik"]
first_released: "<=1991"
date_basis: "sourced limit: list of fonts in a magazine of 1991"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification", "software that opens it"]
---

# Soft-Logik font (PageStream)

The first font system of PageStream, a page layout program. A font has three kinds of files: outlines, spaces, and dot fonts for the screen.

## How to recognise it

TrID gives `00 14 0E 06` for the outlines and `23 69 00` (`#i` and a zero byte) for the dot fonts.

## Versions and variants

- **`.DMF`:** outlines
- **`.FM`:** widths and spaces
- **`.##I` and `.##H`:** dot fonts for the screen, where `##` stands for the size

The maker's manual calls the older files `.PS` and `.PSF` obsolete.

## What opens it

| Program | What it does |
|---|---|
| PageStream (older versions) | the program itself; the manual says that the fonts are no longer supported |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from the maker beyond the page of the manual below.

- [PageStream manual: Installing fonts](https://pagestream.org/?action=Documents&id=1043)
- [AmigaWorld Tech Journal, October 1991](https://archive.org/details/AmigaWorld_Tech_Journal_Volume_1_Number_4_1991-10_IDG_Communications_US), "Font Formats", page 53: a short account of the outlines

## Samples

- [Cubi](https://aminet.net/package/text/tfont/cubi) on Aminet, a font of 2002 made with TypeSmith: `Cubi.dmf` (27,020 bytes) with `Cubi.fm` (562 bytes), and the same font as TrueType beside it

## Original software

None recorded yet.

## Related formats

- [PageStream illustration (IFF ILUS)](../p/pagestream-illustration.md): pictures of the same program
- [Intellifont](../i/intellifont.md): another kind of font it could use

## Technical specification

Not found. An article of 1991 says that the outlines are lines, arcs and Bézier curves, without hints and not encrypted, and that Soft-Logik gave its description to programmers for nothing.

## Open questions and notes

- A list of fonts in an Australian Atari magazine of 1991 calls the `.DMF` files fonts for dot matrix printers, `.12H`, `.24H` and `.36H` screen fonts, and `.FM` the measures. The page above calls the `.DMF` files outlines
- An Amiga magazine of the same year also calls the `.DMF` files outlines

## Sources

- Date: [MAG, 1991](https://archive.org/details/mag-the-australian-atari-gazette-91-03), a list of fonts
- [TrID's list](https://mark0.net/soft-trid-deflist.html): the marks
- [PageStream manual: Installing fonts](https://pagestream.org/?action=Documents&id=1043)
- [MAG, The Australian Atari Gazette, 1991: PageStream fonts](https://archive.org/details/mag-the-australian-atari-gazette-91-03)
- [AmigaWorld Tech Journal, October 1991](https://archive.org/details/AmigaWorld_Tech_Journal_Volume_1_Number_4_1991-10_IDG_Communications_US)
