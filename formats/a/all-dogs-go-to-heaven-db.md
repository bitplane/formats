---
id: all-dogs-go-to-heaven-db
name: "All Dogs Go To Heaven graphics archive (DB0 to DB6)"
also_known_as: []
kinds: ["raster", "game graphics, sprite or bitmap font", "document, catalogue or container"]
extensions: ["db0", "db1", "db2", "db3", "db4", "db5", "db6"]
mime_types: []
platforms: ["DOS"]
developers: ["Polarware"]
first_released: "<=1989"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "documentation"]
---

# All Dogs Go To Heaven graphics archive (DB0 to DB6)

A file with a set of pictures, and some words, from the DOS game All Dogs Go To Heaven. There is one set of seven files with 4 colours and one with 16.

## How to recognise it

There is no signature. The file names are `MRH_DOGC.DB0` to `.DB6` for 4 colours and `MRH_DOGE.DB0` to `.DB6` for 16. In a picture, the two numbers at the start multiplied together give the third.

## Versions and variants

| Name | Card | Pixels |
|---|---|---|
| `MRH_DOGC` | CGA | 4 colours, 4 pixels in a byte |
| `MRH_DOGE` | EGA and Tandy | 16 colours, 2 pixels in a byte |

Nothing in the file says which it is. Engie File Converter tries 4 colours first, and takes 16 if a picture would be wider than 320 pixels.

## What opens it

| Program | What it does |
|---|---|
| [Engie File Converter](https://github.com/Nyerguds/EngieFileConverter) (open source, Windows) | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No description from the maker was found. Engie File Converter's author also worked on the wiki's compression examples, so these two may not be independent:

- [ModdingWiki: All Dogs Archive Format](https://moddingwiki.shikadi.net/wiki/All_Dogs_Archive_Format)
- [ModdingWiki: All Dogs RLE Compression](https://moddingwiki.shikadi.net/wiki/All_Dogs_RLE_Compression)
- [Engie File Converter: `FileFramesDogsDb.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileTypes/Penguin/FileFramesDogsDb.cs) and [`PenguinCompression.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileData/Penguin/PenguinCompression.cs)

## Samples

- The [same ZIP file](https://archive.org/details/Various_DOS_Abandonware_Ark): `mrh_dogc.db0` to `mrh_dogc.db6` and `mrh_doge.db0` to `mrh_doge.db6`, beside a program for each set (not opened)

## Original software

- [Various DOS Abandonware Ark](https://archive.org/details/Various_DOS_Abandonware_Ark), a collection of DOS games: the game is in `All Dogs Go To Heaven (1989)(Mgm Interactive).zip`

It was not opened for this page.

## Related formats

None known.

## Technical specification

Numbers are low byte first, except where noted.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of entries |
| 2 | 8 each | one record for each entry |

A record:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | unpacked size |
| 2 | 2 | size in the file |
| 4 | 4 | where the entry starts |

If the two sizes are the same, the entry is not packed. Otherwise bytes are copied until `1B` comes up. Then a 2-byte count follows, high byte first, and one byte to repeat that often.

An unpacked picture:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | bytes in a row |
| 2 | 2 | height |
| 4 | 2 | size of the pixels: the first two numbers multiplied |
| 6 | | pixels, rows from the top, left pixel in the highest bits |

An entry whose numbers don't fit is a piece of text: ASCII, filled up with zero bytes, usually to 50 bytes.

**Colours.** The 16-colour pictures use the standard EGA colours. The 4-colour version switches while it runs. Most pictures use dark blue, bright green, bright red and yellow (1, 10, 12, 14 in the 16-colour set). The game set in heaven (`.DB1`, all but the first two pictures) uses 1, 3, 5, 7.

## Open questions and notes

- Some pictures come with a second one that is used as a mask. No rule for which ones is known.

## Sources

- [ModdingWiki: All Dogs Go To Heaven](https://moddingwiki.shikadi.net/wiki/All_Dogs_Go_To_Heaven) (year)
- [ModdingWiki: All Dogs Archive Format](https://moddingwiki.shikadi.net/wiki/All_Dogs_Archive_Format)
- [ModdingWiki: All Dogs RLE Compression](https://moddingwiki.shikadi.net/wiki/All_Dogs_RLE_Compression)
- [Engie File Converter: `FileFramesDogsDb.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileTypes/Penguin/FileFramesDogsDb.cs)
- [`PenguinCompression.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileData/Penguin/PenguinCompression.cs)
