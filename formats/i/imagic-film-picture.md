---
id: imagic-film-picture
name: "Imagic Film/Picture"
also_known_as: []
kinds: ["raster"]
extensions: ["ic1", "ic2", "ic3"]
mime_types: []
platforms: ["Atari ST", "Atari STE"]
developers: ["Imagic Grafik"]
first_released: "<=1988"
date_basis: "sourced limit: the review of the program in ST-Computer 3/1988"
registry_ids:
  just_solve: "Imagic Film/Picture"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["imagic"]
opened_by: "open tool"
status: researched
needs: []
---

# Imagic Film/Picture

An Imagic picture is a raster graphic in a format used by the Atari ST series in conjunction with animation. It can be compressed or not, and low, medium, or high-res. The file extension .ic1 is used for low-res, .ic2 for medium, and .ic3 for high. Compressed image data may also be "delta compressed", where it is stored as a set of differences from a reference image (in a separate file named within the headers of the current one). This is commonly used for animation frames.

## How to recognise it

Files start with the [ASCII](https://fileformats.archiveteam.org/wiki/ASCII) string `IMDC`. The following word is 0, 1, or 2 for low, medium, and high-res respectively.

Names other tools give it: `Imagic picture/animation bitmap`.

## Versions and variants

| Extension | Size | Byte at offset 5 | Source |
|---|---|---|---|
| `.ic1` | low | 0 | AtariForumWiki |
| `.ic2` | medium | 1 | AtariForumWiki |
| `.ic3` | high | 2 | AtariForumWiki |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: packed files that stand alone; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [AtariForumWiki: Imagic](https://temlib.org/AtariForumWiki/index.php/Imagic_Film/Picture_file_format): the full layout
- [ST-Computer 12/1988, "ST-Ecke"](https://www.stcarchiv.de/st-computer/1988/12/st-ecke), in German: the whole header, the packing and the way a picture is stored as the change from the one before
- [ST-Computer 3/1988](https://www.stcarchiv.de/st-computer/1988/03/imagic), in German: review of the program

## Samples

- [dexvert samples: imagic](https://sembiance.com/fileFormatSamples/image/imagic/)

## Original software

- [Imagic](https://atariuptodate.de/en/575/imagic), Atari ST, by Alexander Beller and Jörg Drücker, published by Application Systems Heidelberg. The free version with demos: [disk 170](https://downloads.atari-home.de/Public_Domain/Serie_ST-Computer/100-199/PDATS170.msa) and [disk 171](https://downloads.atari-home.de/Public_Domain/Serie_ST-Computer/100-199/PDATS171.msa) of ST-Computer
- [Denise Graphics Interpreter](https://www.atarimania.com/utility-atari-st-denise-graphics-interpreter_45349.html), Atari ST, 1988: the commercial package at Atarimania

Neither was opened for this page.

## Related formats

None recorded yet.

## Technical specification

Numbers have the high byte first. The header, by the Atari-Forum Wiki:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `IMDC` |
| 4 | 2 | screen mode: 0 low, 1 medium, 2 high |
| 6 | 32 | 16 colours |
| 38 | 2 | date, as the Atari's system stores it |
| 40 | 2 | time |
| 42 | 8 | name of the picture that this one builds on, or zeros |
| 50 | 2 | length of the data (the wiki isn't sure) |
| 52 | 4 | registration number |
| 56 | 8 | reserved |
| 64 | 1 | 0 not packed, 1 packed |
| 65 | 1 | only in packed files: −1 if the picture stands alone, else it builds on the other one |
| 66 | 1 | not known |
| 67 | 1 | the special byte |

The data follows at offset 65, or at 68 if packed.

**Packing by the wiki.** Every byte that isn't the special byte stands for itself. After the special byte comes a number n:

| n | Meaning |
|---|---|
| 0 | end of the picture (only if it builds on another one) |
| 1 | a long run: count the further bytes of 1 (o), take the next other byte (k) and then the byte d; d is used 256 × o + k times. The first 1 counts too |
| 2 | in a picture that stands alone: the next byte is used twice. In one that builds on another: another number n follows, and n bytes are taken from the other picture; if it is 1, a long number follows as above |
| 3 or more | the next byte is used n times |

**Packing by RECOIL.** It differs. The program accepts only files with `C8 02` at offset 64, takes the byte at 66 for the special byte, and starts to unpack at 67. The unpacked bytes go down the screen: first the first byte of all 200 rows, then the second, up to the 160th. After the special byte:

| Next bytes | Meaning |
|---|---|
| the special byte again | that byte once |
| 0, n, d | d is used n + 1 times |
| 1, more bytes of 1 (o), a byte that isn't looked at, n, d | d is used 257 + 256 × o + n times |
| 2, 0 | the rest is 0 |
| 2, 1 … | a long number as above, for a run of 0 |
| 2, 2, bytes up to a 0 | skipped |
| 2, n | n + 1 times 0 |
| n (3 or more), d | d is used n + 1 times |

## Open questions and notes

- The article in ST-Computer 12/1988 describes the header and the packing a third time, from the time of the program. It agrees with the wiki on the header but hasn't been compared with the two descriptions of the packing step by step.
- The two descriptions of the packing can't both be right for the same file. Either there are two kinds, or one is wrong; no file was opened to find out.
- The value `C8` at offset 64 is 200, the number of rows, so RECOIL's files may have a different header there.

## Sources

- Date: [ST-Computer 3/1988](https://www.stcarchiv.de/st-computer/1988/03/imagic)
- Maker: [Imagic at AtariUpToDate](https://atariuptodate.de/en/575/imagic)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Imagic_Film/Picture), CC0
- [recoil: `recoil.fu` line 13125](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L13125)
- [AtariForumWiki: Imagic](https://temlib.org/AtariForumWiki/index.php/Imagic_Film/Picture_file_format)
