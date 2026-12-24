---
id: nintendo-wii-opening-banner
name: "Nintendo Wii opening banner"
also_known_as: ["opening.bnr", "IMET", "00000000.app"]
kinds: ["animation", "texture"]
extensions: ["bnr", "app"]
mime_types: []
platforms: ["Nintendo Wii"]
developers: ["Nintendo"]
first_released: "unknown"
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

# Nintendo Wii opening banner

The moving picture and sound that the Wii shows for a disc or a channel. It is an archive with layouts, animations and pictures inside.

## How to recognise it

The letters `IMET` stand at offset 64 in a file from a disc, and at offset 128 in a file from the console's memory. A `U.8-` archive (`55 AA 38 2D`) follows 1,472 bytes after the start of these letters.

## Versions and variants

| From | Before `IMET` |
|---|---|
| disc | 64 zero bytes |
| console memory | text about the program version (48 bytes), its builder (16 bytes), 64 zero bytes |

## What opens it

| Program | What it does |
|---|---|
| [parse-opening.c](https://wiibrew.org/wiki/Opening.bnr), linked on WiiBrew | writes the content to separate files |
| [rom-properties](https://github.com/GerbilSoft/rom-properties) (open source) | reads the titles in the header |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Opening.bnr](https://wiibrew.org/wiki/Opening.bnr) and [U8 archive](https://wiibrew.org/wiki/U8_archive), on WiiBrew
- [wii_banner.h](https://github.com/GerbilSoft/rom-properties/blob/238f54b984ccf4128ee83c81f7a99be1a9b98a22/src/libromdata/Console/wii_banner.h), the header in rom-properties

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Nintendo Wii TPL](../n/nintendo-wii-tpl.md): the pictures inside
- [Wii save banner (WIBN)](../n/nintendo-wii-save-banner.md): the banner of a saved game, a different format

## Technical specification

From WiiBrew; rom-properties has the same header. Numbers are big-endian. Offsets count from the letters `IMET`.

| Offset | Size | Content |
|---|---|---|
| 0 | 4 | `IMET` |
| 4 | 4 | number of bytes that the checksum covers |
| 8 | 4 | version, always 3 |
| 12 | 12 | sizes of `icon.bin`, `banner.bin` and `sound.bin` |
| 24 | 4 | numbers of further files (2 bytes), flags, a zero byte |
| 28 | 840 | the title in 10 languages: 2 lines of 21 characters each, 2 bytes per character |
| 868 | 588 | zeros |
| 1456 | 16 | MD5 checksum, made with zeros in this place |
| 1472 | | archive |

The archive holds `meta/banner.bin` for the large picture, `meta/icon.bin` for the small one in the menu, and `meta/sound.bin`. Each of the three starts with 32 bytes: `IMD5`, the size of the rest, 8 zero bytes and the MD5 checksum of the rest. The first two are then again an archive, mostly packed with LZ77:

| Folder | Content |
|---|---|
| `arc/anim` | animations, `.brlan` |
| `arc/blyt` | layouts, `.brlyt` |
| `arc/timg` | pictures, [TPL](../n/nintendo-wii-tpl.md) |

An archive starts with `55 AA 38 2D`, the position of its list (always 32), the size of the list with its names, the position of the data and 16 zero bytes. The list has 12 bytes per entry: kind (1 byte, 0 file, 1 folder), position of the name (3 bytes), position of the data (4 bytes), size (4 bytes). For a folder the size is the number of its last entry.

## Open questions and notes

- WiiBrew says that the final 16 bytes of the header look random and are the checksum.

## Sources

- Date: no source
- [Opening.bnr](https://wiibrew.org/wiki/Opening.bnr)
- [U8 archive](https://wiibrew.org/wiki/U8_archive)
- [wii_banner.h](https://github.com/GerbilSoft/rom-properties/blob/238f54b984ccf4128ee83c81f7a99be1a9b98a22/src/libromdata/Console/wii_banner.h)
