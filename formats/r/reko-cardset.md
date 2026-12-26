---
id: reko-cardset
name: "REKO Cardset"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["reko", "rkp"]
mime_types: []
platforms: ["Amiga"]
developers: ["REKO Productions"]
first_released: "<=1993"
date_basis: "sourced limit: the year given for two extension disks of the game"
registry_ids:
  just_solve: "REKO Cardset"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["rekoCardset"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# REKO Cardset

Pictures of playing cards for card games, all in one file. The format began on the Amiga, with a game called Klondike. Later kinds are for the PC.

## How to recognise it

Amiga: Files start with ASCII "`REKO`".

RKP 8: Files start with ASCII "`PCREKO`", followed by bytes `0x44 0x20`. Byte `0x08` (the bit depth) appears at offset 20.

RKP 16: Files start with ASCII "`PCREKO`", followed by bytes `0x00 0x00`. Byte `0x10` appears at offset 20.

RKP 24: Files apparently start with ASCII "`PCRKP`", followed by byte `0x00`. If the four bytes at offset 8 are all `0x00` (meaning the card size is variable), the cards use JPEG format. Otherwise, the cards use BMP format.

Names other tools give it: `Reko CardSet`.

## Versions and variants

| Kind | Begins with | Pictures | Source |
|---|---|---|---|
| Amiga | `REKO` | up to 256 colours, or the Amiga's HAM mode; 55, 59 or 68 cards | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/REKO_Cardset) |
| RKP 8 | `PCREKO`, `44 20` | 256 colours | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/REKO_Cardset) |
| RKP 16 | `PCREKO`, `00 00` | 15 bits per pixel | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/REKO_Cardset) |
| RKP 24 | `PCRKP`, `00` | [JPEG](../j/jpeg.md) or [BMP](../b/bmp.md) files | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/REKO_Cardset) |

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the Amiga and PC kinds |
| [reko2png](https://github.com/Sembiance/reko2png) (C) | converts to PNG |
| [sdiREKO-DT](http://aminet.net/package/util/dtype/sdiREKO-DT) (Amiga) | lets Amiga programs open `.reko` and `.rkp` |
| [MREKO 1.2](https://aminet.net/util/dtype/mreko-1.2.readme) (Amiga, freeware), by Michal Letowski | lets Amiga programs open the Amiga kind: sets of 55, 59 and 68 cards |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [sdiREKO-DT](http://aminet.net/package/util/dtype/sdiREKO-DT), Dirk Stöcker, 2003: the file `DataFormat.TXT` inside describes the Amiga kind

## Samples

- Card sets for the Amiga game at the Internet Archive, such as [Ocean](https://archive.org/details/Klondike_Deluxe_2_Card_Set_Ocean_19xx_Tom-Tiger_addon) and [Birds](https://archive.org/details/Klondike_Deluxe_3_Card_Set_Birds_19xx_DeJardin_John_addon). A search for "Klondike Deluxe Card Set" shows about 30 more
- [dexvert samples: rekoCardset](https://sembiance.com/fileFormatSamples/image/rekoCardset/)

## Original software

- [Klondike Deluxe 4.53](https://archive.org/details/klondike_REKO_exe) (2001, for the PC), by REKO Productions, at the Internet Archive. It follows the maker's earlier Amiga game Klondike Deluxe AGA, and also reads the card sets made for that
- Klondike for the Amiga, [extension disk 1](https://archive.org/details/Klondike_Extension_Disk_1_1993_Reko_AGA_h_LGD_use_as_disk_3) and [extension disk 2](https://archive.org/details/Klondike_Extension_Disk_2_1993_Reko_AGA_h_LGD_use_as_disk_3) (1993), at the Internet Archive. The disk with the game itself was not found

None of them was opened for this page.

## Related formats

None recorded yet.

## Technical specification

From deark's source. The Amiga kind is big-endian:

| Byte | Size | Meaning |
|---|---|---|
| 0 | 4 | `REKO` |
| 4 | 4 | length of what follows |
| 8 | 4 | length of one card |
| 12 | 2 | height |
| 14 | 2 | width, normally 88 |
| 16 | 4 | Amiga screen mode |
| 20 | 1 | bits per pixel |
| 21 | 1 | number of cards |

Then come the palette and the cards, one after another and not packed. The palette has 2 to the power of the bits per pixel colours, or a quarter of that in HAM mode, with 3 bytes each: red, green, blue. HAM mode is bit 11 of the screen mode. Each row of a card holds one bit plane after another, the lowest bit first, and width / 8 bytes per plane. If the width says 89 to 96, deark takes 88, except for a file with 96 and 4 bits.

RKP 8 and RKP 16 are little-endian: signature (8), length of what follows (4), length of one card (4), width (2), height (2), bits per pixel (1), number of cards (1). Each card begins with its width − 1 and its height − 1 (2 bytes each), which the length of a card doesn't count. In RKP 8 a palette of 256 colours follows (2 bytes each, also not counted), then one byte per pixel. In RKP 16 a pixel has 2 bytes. Both have 5 bits for each colour, with red in the highest.

RKP 24 has numbers of 4 bytes, low byte first, from offset 8 on: length of one card, length of what follows, width, height, bits per pixel, number of cards. The cards start at 1,104. If the length of a card is 0, each is a JPEG file with its length in front (4 bytes).

## Open questions and notes

None recorded yet.

## Sources

- Date: [Klondike, extension disk 1](https://archive.org/details/Klondike_Extension_Disk_1_1993_Reko_AGA_h_LGD_use_as_disk_3)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/REKO_Cardset), CC0
- [deark: `modules/reko.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/reko.c)
- [dexvert: `src/format/image/rekoCardset.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/rekoCardset.js)
- <http://aminet.net/package/util/dtype/sdiREKO-DT>
- [MREKO 1.2](https://aminet.net/util/dtype/mreko-1.2.readme)
- [Klondike Deluxe 4.53 at the Internet Archive](https://archive.org/details/klondike_REKO_exe)
