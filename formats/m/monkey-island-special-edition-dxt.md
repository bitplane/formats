---
id: monkey-island-special-edition-dxt
name: "Monkey Island Special Edition texture (DXT)"
also_known_as: ["DXT"]
kinds: ["texture"]
extensions: ["dxt"]
mime_types: []
platforms: ["Windows", "Xbox 360"]
developers: ["LucasArts"]
first_released: "2009"
date_basis: "sourced: the year of the first game with it, The Secret of Monkey Island: Special Edition"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software", "MIME type"]
---

# Monkey Island Special Edition texture (DXT)

Pictures in the new versions of the first two Monkey Island games, of 2009 and 2010. The file is a block of S3TC (DXT) texture data behind a header of only 12 bytes. It stands inside the game's bundle.

## How to recognise it

The file begins with the four letters of the DXT kind, the same letters that a DDS file uses. A width and a height follow at once. A file that begins with `DDS ` is an ordinary DDS picture and not this format.

## Versions and variants

- The Secret of Monkey Island: Special Edition: the data stand plain behind the header
- Monkey Island 2 Special Edition: LeChuck's Revenge: the data behind the header are packed with gzip and begin with `1F 8B`
- In bundles with the high byte first, the width and height also have the high byte first

## What opens it

| Program | What it does |
|---|---|
| Monkey Island Explorer | open source, Windows: shows the pictures and saves them as PNG or DDS |
| Monkey Island Image Converter | by the same author, puts changed pictures back into the game |

## Documentation

- [`uMIExplorer_Base.pas`](https://github.com/bgbennyboy/Monkey-Island-Explorer/blob/b03a5da7b9408b2d650abb123c9ec1cdc852069d/uMIExplorer_Base.pas) of Monkey Island Explorer: the procedure `WriteDDSToStream` reads the header and makes a DDS file

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Double Fine textures](../d/double-fine-textures.md): Full Throttle Remastered has files with the same ending

## Technical specification

From the [source of Monkey Island Explorer](https://github.com/bgbennyboy/Monkey-Island-Explorer/blob/b03a5da7b9408b2d650abb123c9ec1cdc852069d/uMIExplorer_Base.pas).

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | DXT kind, four letters |
| 4 | 4 | width |
| 8 | 4 | height |
| 12 | rest | DXT blocks, or a gzip stream that holds them |

## Open questions and notes

None recorded yet.

## Sources

- [Monkey Island Explorer, readme](https://github.com/bgbennyboy/Monkey-Island-Explorer/blob/b03a5da7b9408b2d650abb123c9ec1cdc852069d/README.md)
- [The Secret of Monkey Island](https://en.wikipedia.org/wiki/The_Secret_of_Monkey_Island:_Special_Edition), Wikipedia: the special edition of July 2009
- [`uMIExplorer_Base.pas`](https://github.com/bgbennyboy/Monkey-Island-Explorer/blob/b03a5da7b9408b2d650abb123c9ec1cdc852069d/uMIExplorer_Base.pas)
