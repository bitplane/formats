---
id: esi-font
name: "ShareData ESI font"
also_known_as: ["ESI"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["esi"]
mime_types: []
platforms: ["DOS"]
developers: ["William K. Mason"]
first_released: "1984"
date_basis: "the year inside the format's own key"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# ShareData ESI font

A bitmap font used by DOS games and programs from several companies, such as ShareData, First Row Software and Wesson International. It is in Jeopardy!, Family Feud, Sesame Street: First Writer and Tracon, among others. The pixels are scrambled.

## How to recognise it

There is no signature. The number of characters (offset 1) times the bytes of a character (offset 8) plus 109 is the length of the file.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Westwood Font Editor](https://github.com/Nyerguds/WWFontEditor/blob/ecfe3095662a346cb4875922b214d76ccb541291/WWFontEditor/Domain/FontTypes/FontFileEsi.cs) (Windows) | opens, saves and converts the font |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ModdingWiki, ESI Format](https://moddingwiki.shikadi.net/wiki/ESI_Format): the format, with a viewer in FreeBASIC
- [Westwood Font Editor, `FontFileEsi.cs`](https://github.com/Nyerguds/WWFontEditor/blob/ecfe3095662a346cb4875922b214d76ccb541291/WWFontEditor/Domain/FontTypes/FontFileEsi.cs): the reader

## Samples

- [Jeopardy!](https://archive.org/details/sharedatajeopardy5.25floppy): `MICPRINT.ESI` and `MONO.ESI`
- [Family Feud](https://archive.org/details/msdos_Family_Feud_1987): `famifeud/MICPRINT.ESI` and `famifeud/MONO.ESI`
- [Tracon](https://archive.org/details/msdos_Tracon_Air_Traffic_Control_Simulator_1989): `TraconAi/TRACON.ESI`

## Original software

- [Jeopardy!](https://archive.org/details/sharedatajeopardy5.25floppy), ShareData, 1987, for DOS
- [Family Feud](https://archive.org/details/msdos_Family_Feud_1987), ShareData, 1987, for DOS
- [Tracon](https://archive.org/details/msdos_Tracon_Air_Traffic_Control_Simulator_1989), Wesson International, 1989, for DOS
- [Sesame Street: First Writer](https://archive.org/details/FIRSTWRITER), 1989, for DOS

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 1 | not known. Perhaps the place of the base line |
| 0x01 | 1 | number of characters |
| 0x02 | 1 | shift, with sign. 1 is normal |
| 0x03 | 1 | not known, 1 in the files that were seen |
| 0x04 | 1 | not known |
| 0x05 | 1 | height to draw |
| 0x06 | 2 | bytes in a row |
| 0x08 | 2 | bytes in a character |
| 0x0A | 1 | height down to the base line |
| 0x0B | 1 | not known. Perhaps the space between characters |
| 0x0C | 1 | 0 in the files that were seen |
| 0x0D | 95 | widths in pixels |
| 0x6C | 1 | mostly 0 |
| 0x6D | | the characters |

The characters start with `!` (33). There is no space in the font. A row has the highest bit on the left, and the top row comes first. The number of stored rows, bytes in a character / bytes in a row, is often larger than the height to draw. The rest is left out.

With a shift of 2, the first character of the font uses the second picture and the second width, and so on.

**Scrambling.** The pixels are combined by exclusive or with a key of 14 bytes, over and over, starting with the first byte at 0x6D. The header isn't scrambled. The key hides the year 1984 and the name of the maker. It is in both sources.

## Open questions and notes

- The same person made the word processor Dot Writer. Its fonts have another format.

## Sources

- Date: [ModdingWiki, ESI Format](https://moddingwiki.shikadi.net/wiki/ESI_Format): the key reads "(C)1984WKMASON"
- [Westwood Font Editor, `FontFileEsi.cs`](https://github.com/Nyerguds/WWFontEditor/blob/ecfe3095662a346cb4875922b214d76ccb541291/WWFontEditor/Domain/FontTypes/FontFileEsi.cs)
