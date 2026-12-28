---
id: transylvania-font
name: "Transylvania font"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["gda"]
mime_types: []
platforms: ["DOS"]
developers: ["Penguin Software"]
first_released: "<=1986"
date_basis: "sourced limit: the year of the games in this version"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Transylvania font

The bitmap font of the adventure games Transylvania and Transylvania II: The Crimson Crown. All characters have 8 × 8 pixels with one bit each.

## How to recognise it

The file has exactly 1,024 bytes and starts with 00 11 00 03.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Westwood Font Editor](https://github.com/Nyerguds/WWFontEditor/blob/ecfe3095662a346cb4875922b214d76ccb541291/WWFontEditor/Domain/FontTypes/FontFileTran.cs) (Windows) | opens and converts the font. See the notes about saving |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ModdingWiki, Transylvania Font](https://moddingwiki.shikadi.net/wiki/Transylvania_Font): the format, with an example
- [Westwood Font Editor, `FontFileTran.cs`](https://github.com/Nyerguds/WWFontEditor/blob/ecfe3095662a346cb4875922b214d76ccb541291/WWFontEditor/Domain/FontTypes/FontFileTran.cs): the reader

## Samples

- [Transylvania](https://archive.org/details/msdos_Transylvania_1986): [`CHARSET.GDA`](https://archive.org/download/msdos_Transylvania_1986/Transylvania_1986.zip/transyl1%2FCHARSET.GDA) (1,024 bytes)
- [Transylvania II: The Crimson Crown](https://archive.org/details/msdos_Transylvania_2_-_The_Crimson_Crown_1986): `charset.gda` (1,024 bytes) in the folder `transyl2`

## Original software

- [Transylvania](https://archive.org/details/msdos_Transylvania_1986), 1986, DOS
- [Transylvania II: The Crimson Crown](https://archive.org/details/msdos_Transylvania_2_-_The_Crimson_Crown_1986), 1986, DOS

## Related formats

None known.

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0x000 | 4 | 00 11 00 03 |
| 0x004 | 1,016 | 127 characters of 8 bytes, from the space (32) to 158 |
| 0x3FC | 4 | not used |

Each byte is a row, the top row first. **The lowest bit is on the left**, the other way round than in most fonts. The B at 0x114 is `1F 3F 33 1F 33 3F 1F 00`.

## Open questions and notes

- The Westwood Font Editor's code for saving doesn't fit its code for reading: it leaves out the first 4 bytes, starts with character 0 and puts the highest bit on the left. A saved font would not be one of this format.
- The games are from 1982 and later, but the first versions were for other computers. No source was found for the date of the DOS version.

## Sources

- Date: [Transylvania](https://archive.org/details/msdos_Transylvania_1986), 1986, on archive.org
- [ModdingWiki, Transylvania Font](https://moddingwiki.shikadi.net/wiki/Transylvania_Font)
- [Westwood Font Editor, `FontFileTran.cs`](https://github.com/Nyerguds/WWFontEditor/blob/ecfe3095662a346cb4875922b214d76ccb541291/WWFontEditor/Domain/FontTypes/FontFileTran.cs)
