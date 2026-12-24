---
id: charpad
name: "CharPad"
also_known_as: ["CTM"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["ctm"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["Subchrist Software"]
first_released: "~2003"
date_basis: "estimate, with a sourced limit of <=2020"
registry_ids:
  just_solve: "CharPad"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["charPad"]
opened_by: "open tool"
status: researched
needs: ["date", "versions"]
---

# CharPad

Characters, tiles and maps for Commodore 64 games, made with CharPad, an editor for Windows. A map is built from tiles, and a tile from characters of 8 × 8 pixels.

## How to recognise it

The file starts with the letters `CTM`. The next byte is the version. The extension is `.ctm`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 5 | not found | The only version that RECOIL reads | [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) |
| Others | not found | Not described in the sources read | as above |

## What opens it

| Program | What it does |
|---|---|
| view64 | decodes the picture |
| RECOIL | decodes the picture: version 5 files only; tiles and characters |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeCtm`

### More links

- [CharPad](https://subchristsoftware.itch.io/charpad-c64-free) (the site refuses automated readers; not checked)

## Samples

- [dexvert samples: charPad](https://sembiance.com/fileFormatSamples/image/charPad/)

## Original software

- CharPad C64: free, for Windows; see the link above

## Related formats

- [C64 bitmap font](../c/c64-bitmap-font.md): the characters alone

## Technical specification

From RECOIL's source, for version 5. The header has 20 bytes. Offset 8 tells how colours are given: one for all, one per tile or one per character. Flags at 9 say whether there are tiles and whether pixels have 2 bits. Then come the number of characters, the number of tiles, the size of a tile and the size of the map. | Offset | Content |
| ---: | --- |
| 4 | background |
| 5, 6 | the two shared colours |
| 7 | colour, if there is one for all |
| 8 | how colours are given: 0, 1, 2 |
| 9 | flags: 1 tiles, 2 the characters of the tiles aren't listed but simply follow each other, 4 pixels of 2 bits |
| 10 | number of characters, less 1 (2 bytes) |
| 12 | number of tiles, less 1 (2 bytes) |
| 14, 15 | width and height of a tile in characters |
| 16, 18 | width and height of the map (2 bytes each) |

After the header come 8 bytes for each character, one byte for its colour, the tiles, the colours of the tiles, and the map with 2 bytes for each place.

## Open questions and notes

None recorded yet.

## Sources

- Date: [RECOIL news](https://recoil.sourceforge.net/news.html) (reads it since version 5.1.0, 8 September 2020); the first survey named <https://csdb.dk/release/?id=26959>, a site that refuses automated readers
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CharPad), CC0
- [dexvert: `src/format/image/charPad.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/charPad.js)
- [recoil: `recoil.fu` line 11739](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11739)
