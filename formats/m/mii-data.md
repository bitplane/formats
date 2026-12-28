---
id: mii-data
name: "Mii data"
also_known_as: ["Revolution Character Data", "RCD", "RSD", "CFSD", "FFSD", "CHARINFO"]
kinds: ["3D model or scene"]
extensions: ["rcd", "rsd", "cfsd", "ffsd", "charinfo", "mii", "mae", "miigx"]
mime_types: []
platforms: ["Wii", "Nintendo 3DS", "Wii U", "Nintendo Switch"]
developers: ["Nintendo"]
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
needs: ["date"]
---

# Mii data

Descriptions of Miis, the cartoon people that stand for players on Nintendo consoles. The file has no picture. It has numbers for the shape, place and colour of eyes, hair, mouth and so on, from which the console draws the figure.

## How to recognise it

No mark for all kinds. In the kinds for the 3DS and Wii U the fourth byte tells the console: `30` for the 3DS and `40` for the Wii U.

## Versions and variants

| Kind | Console | Notes |
|---|---|---|
| RCD | Wii | Revolution Character Data; no checksum. `.mii`, `.mae` and `.miigx` are unofficial endings for it |
| RSD | Wii | Revolution Store Data; RCD with a checksum of two bytes |
| CFSD | 3DS | two zero bytes and a checksum at the end |
| FFSD | Wii U | like CFSD |
| CFCD, FFCD | 3DS, Wii U | the same without zero bytes and checksum, inside the database of the console; the names are guesses |
| NFSD | Switch | in the database of the console, with two checksums; the name is not official |
| CHARINFO | Switch | in games, no checksum; Mario Golf: Super Rush gives it the ending `.mii` |
| MNMS | web | stored by the Mii Studio web page; the name is not official |

## What opens it

| Program | What it does |
|---|---|
| [mii2studio](https://github.com/HEYimHeroic/mii2studio) | reads the kinds of several consoles and turns them into the data of Mii Studio |

## Documentation

- [MiiDataFiles, `README.md`](https://github.com/HEYimHeroic/MiiDataFiles/tree/73d63981a248498a70b460d731b2561363ce22c2): all kinds and their names
- [WiiBrew: Mii data](https://wiibrew.org/wiki/Mii_data): the data on the Wii
- [3dbrew: Mii](https://www.3dbrew.org/wiki/Mii): the data on the 3DS
- [mii2studio, `gen1_wii.ksy`](https://github.com/HEYimHeroic/mii2studio/blob/0baacabead3b704f444c0400e6eee27644bbc5d9/gen1_wii.ksy): each value of the Wii kind, as a Kaitai Struct file

## Samples

- [MiiDataFiles](https://github.com/HEYimHeroic/MiiDataFiles/tree/73d63981a248498a70b460d731b2561363ce22c2): files from the Mii Library

## Original software

None recorded yet.

## Related formats

- [FaceGen face and head model (FG, EGT, EGM, TRI)](../f/facegen-face.md): faces as numbers in another program

## Technical specification

The Wii Remote stores Miis in two blocks of 752 bytes. A block begins with `RNCD` and ends with a checksum, CRC-16 with the polynomial 1021 (hexadecimal). The Wii uses the second block if the checksum of the first is wrong.

## Open questions and notes

- The ending `.miis` stands in lists of file endings only. No source opened here has it.

## Sources

- Date: no source
- [MiiDataFiles, `README.md`](https://github.com/HEYimHeroic/MiiDataFiles/tree/73d63981a248498a70b460d731b2561363ce22c2)
- [WiiBrew: Mii data](https://wiibrew.org/wiki/Mii_data)
- [3dbrew: Mii](https://www.3dbrew.org/wiki/Mii)
- [mii2studio, `gen1_wii.ksy`](https://github.com/HEYimHeroic/mii2studio/blob/0baacabead3b704f444c0400e6eee27644bbc5d9/gen1_wii.ksy)
