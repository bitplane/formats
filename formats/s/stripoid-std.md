---
id: stripoid-std
name: "Stripoid picture"
also_known_as: ["STD"]
kinds: ["raster"]
extensions: ["std"]
mime_types: []
platforms: ["Windows"]
developers: ["Thomas Zeh"]
first_released: "1994"
date_basis: "sourced"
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

# Stripoid picture

Pictures of Stripoid, a game for Windows 3 in which the player clears levels of tiles. They are ordinary Windows bitmaps with another mark at the start.

## How to recognise it

The file starts with `SD` instead of `BM`. The bytes after that are those of a [BMP](../b/bmp.md) file.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| any reader of Windows bitmaps | reads the picture after the first two bytes have been changed to `BM` |
| Stripoid (Windows, closed) | the game itself |

The change was tried for this page by reading the header and the size of the pixels, not by showing the picture.

## Documentation

No description was found.

## Samples

In the game below: `INTRO.STD` and `PIC1.STD` to `PIC12.STD`.

## Original software

- [Stripoid](https://archive.org/details/stripoid) (1994) at the Internet Archive

Its data files were opened for this page. The game was not run.

## Related formats

- [BMP](../b/bmp.md): the same but for the first two bytes

## Technical specification

Seen in the 13 pictures of the game. They have 8 bits for each pixel and are not compressed. The palette has 256 colours, in `PIC5.STD` only 253. `INTRO.STD` has 320 × 200 pixels, the others have 130 × 400.

After the pixels come two zero bytes. In 11 of the 13 files more bytes follow, which aren't needed. They are leftovers of a text: `s`, `st` and so on up to `stripoidstr`, then spaces and an end of line. In those files the size in the header doesn't fit the file.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Stripoid](https://archive.org/details/stripoid)
- [Stripoid](https://archive.org/details/stripoid), for the files
