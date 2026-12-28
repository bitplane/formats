---
id: degas-image
name: "DEGAS image"
also_known_as: []
kinds: ["raster"]
extensions: ["pi1", "pi2", "pi3", "suh", "pc1", "pc2", "pc3"]
mime_types: []
platforms: ["Atari ST", "Atari STE"]
developers: ["Tom Hudson"]
first_released: "1985"
date_basis: "sourced"
registry_ids:
  just_solve: "DEGAS image"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["degasHi", "degasHiPI", "degasLow", "degasLowPI", "degasMed", "degasMedPI"]
opened_by: "library"
status: researched
needs: []
---

# DEGAS image

DEGAS image refers to a family of raster graphics formats associated with the DEGAS (or D.E.G.A.S., for Design & Entertainment Graphic Arts System) and DEGAS Elite paint programs for Atari ST, written by Tom Hudson and published by Batteries Included.

The compressed formats use [PackBits](https://fileformats.archiveteam.org/wiki/PackBits) compression.

## How to recognise it

Names other tools give it: `DEGAS hi-res compressed bitmap`, `Degas (High Resolution - RLE) :degas:`, `DEGAS hi-res bitmap`, `Degas (High Resolution) :degas:`, `DEGAS low-res compressed bitmap`, `Degas (Low Resolution - RLE) :degas:`, `Degas (Low Resolution) :degas:`, `DEGAS med-res compressed bitmap`, `Degas (Medium Resolution - RLE) :degas:`, `DEGAS med-res bitmap`, `Degas (Medium Resolution) :degas:`.

## Versions and variants

| Extension | Picture | Packed | Program | Source |
|---|---|---|---|---|
| `.pi1`, `.pi2`, `.pi3` | low, medium and high ST resolution | no | DEGAS (1985) | ArchiveTeam wiki |
| the same, with 32 more bytes for colour cycling | as above | no | DEGAS Elite (1986) | ArchiveTeam wiki, [Wikipedia: DEGAS (software)](https://en.wikipedia.org/wiki/DEGAS_%28software%29) |
| `.pc1`, `.pc2`, `.pc3` | as above | PackBits, one colour plane row at a time | DEGAS Elite (1986) | ArchiveTeam wiki, dexvert |
| `.suh` | high resolution, same layout as `.pi3` | no | not found | RECOIL |

Pictures for later Atari machines are on [Extended DEGAS image](../e/extended-degas-image.md).

## What opens it

| Program | What it does |
|---|---|
| Pillow plugin pillow-degas (third party) | reads `.pi1` to `.pi3` and `.pc1` to `.pc3` |
| RECOIL | decodes the picture: plain and packed, all three resolutions |
| Netpbm pi1toppm, pi3topbm, pc1toppm | decodes the picture: only `.pi1`, `.pi3` and `.pc1` |
| wuimg | decodes the picture |
| deark | decodes the picture |
| abydosconvert | decodes the picture |
| XnView | named in its format list, depth unknown; dexvert's notes say it gets some files wrong |
| [Canvas](../c/canvas-atari.md) | paint program for the Atari ST; loads and saves the plain kinds |
| [pillow-netpbm](https://pypi.org/project/pillow-netpbm/) (Pillow plugin) | reads `.pi1`, `.pi3` and `.pc1`, if Netpbm's converters are installed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [DEGAS Elite manual](https://archive.org/details/degas-elite-integral-solutions) (Batteries Included, 1986), Appendix E: the picture files, their packing, the 32 bytes for colour cycling, and the brush, icon and fill files

### More links

- [ST Picture Formats](https://temlib.org/AtariForumWiki/index.php/ST_Picture_Formats)
- [MultimediaWiki article](http://wiki.multimedia.cx/index.php?title=Degas)
- [Atari-Forum Wiki: DEGAS Elite Compressed](https://temlib.org/AtariForumWiki/index.php/DEGAS_Elite_Compressed_file_format): the packing and the 32 bytes at the end
- [ATARI.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FATARI%2FATARI.TXT): "ST Picture Formats", edited by David Baggett, with other picture forms of the Atari ST, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

- <http://cd.textfiles.com/suzybatari2/degas/>
- <http://cd.textfiles.com/geminiatari/FILES/EMAG/> (see the [index](http://cd.textfiles.com/geminiatari/FILES/EMAG/00_LIST.TXT))
- <http://samples.libav.org/image-samples/atarist/degas/>
- [ST Library](http://www.page6.org/st_lib/st_lib.htm) →
  - [ST5](http://www.page6.org/st_lib/standard/st0005.php) (PI1, PI2)
  - [ST370](http://www.page6.org/st_lib/standard/st0370.php) (PC1)
  - [ST1049](http://www.page6.org/st_lib/standard/st1049.php) (PI1)
  - [CL053](http://www.page6.org/st_lib/clipart/cl053.php) through [CL070](http://www.page6.org/st_lib/clipart/cl070.php) (PI3)
  - [CL071](http://www.page6.org/st_lib/clipart/cl071.php) (PI3, PC3)
- <http://whatis.rest7.com/how-to-open-pi1-file> (Sample Degas Pi1 images)
- <http://whatis.rest7.com/how-to-open-pi2-file> (Sample Degas Pi2 images)
- <http://whatis.rest7.com/how-to-open-pi3-file> (Sample Degas Pi3 images)
- [dexvert samples: degasHi](https://sembiance.com/fileFormatSamples/image/degasHi/)
- [dexvert samples: degasHiPI](https://sembiance.com/fileFormatSamples/image/degasHiPI/)
- [dexvert samples: degasLow](https://sembiance.com/fileFormatSamples/image/degasLow/)
- [dexvert samples: degasLowPI](https://sembiance.com/fileFormatSamples/image/degasLowPI/)
- [dexvert samples: degasMed](https://sembiance.com/fileFormatSamples/image/degasMed/)
- [dexvert samples: degasMedPI](https://sembiance.com/fileFormatSamples/image/degasMedPI/)
- [dexvert samples: iffILBM](https://sembiance.com/fileFormatSamples/image/iffILBM/)

## Original software

- DEGAS (1985) and DEGAS Elite (1986), Batteries Included, Atari ST; write the format. One copy: [Degas Elite v1.1](https://archive.org/details/degas-elite-v1.1) (archive.org)

## Related formats

Other DEGAS formats:
- [DEGAS Elite icon](../d/degas-elite-icon.md) (.ICN)
- DEGAS Elite block (.BL1, .BL2, .BL3): These files are in [ILBM](../i/ilbm.md) format, with an unusual file extension. ([examples](http://cd.textfiles.com/806atari/401-500/438/DEGELITE/BLOCKS/))
- [DEGAS Elite brush](../d/degas-elite-brush.md) (.BRU) ([examples](http://cd.textfiles.com/806atari/401-500/438/DEGELITE/BRUSHES/))
- DEGAS Elite fill pattern (.FIL, .FI1, .FI2) ([examples](http://cd.textfiles.com/806atari/401-500/438/DEGELITE/FILLS/))
- [Extended DEGAS image](../e/extended-degas-image.md) (.PI4, .PI5, .PI6, .PI7, .PI8, .PI9)

See also:
- [Atari ST color palette](https://fileformats.archiveteam.org/wiki/Atari_ST_color_palette)
- [ILBM](../i/ilbm.md): the format of the blocks that DEGAS Elite cuts out of a picture (`.bl1` to `.bl3`)
- [DEGAS Elite fill pattern](../d/degas-elite-fill-pattern.md): another file of the program

## Technical specification

What the ArchiveTeam wiki says:

### Formats

There are nine main DEGAS image formats:

| Format | Resolution | Ext. | Signature | File size |
|---|---|---|---|---|
| DEGAS low res. | 320×200, 16 colors | .PI1 | `00 00` | 32034 |
| DEGAS medium res. | 640×200, 4 colors | .PI2 | `00 01` | 32034 |
| DEGAS high res. | 640×400, 2 colors | .PI3 | `00 02` | 32034 |
| DEGAS Elite low res. | 320×200, 16 colors | .PI1 | `00 00` | 32066 |
| DEGAS Elite medium res. | 640×200, 4 colors | .PI2 | `00 01` | 32066 |
| DEGAS Elite high res. | 640×400, 2 colors | .PI3 .SUH | `00 02` | 32066 |
| DEGAS Elite low res. compressed | 320×200, 16 colors | .PC1 | `80 00` | (varies) |
| DEGAS Elite medium res. compressed | 640×200, 4 colors | .PC2 | `80 01` | (varies) |
| DEGAS Elite high res. compressed | 640×400, 2 colors | .PC3 | `80 02` | (varies) |

For formats with extensions .PI4 through .PI9, see [Extended DEGAS image](../e/extended-degas-image.md).

From the Atari Forum Wiki, for the plain files: big-endian. A 2-byte resolution, a palette of 16 colours (32 bytes) and 32,000 bytes of screen memory. DEGAS Elite adds 32 bytes at the end, for animation by changing colours. In high resolution, the lowest bit of the first colour tells what the bits mean: with 1, set pixels are black on white, with 0 white on black.

In a packed file, the packed screen starts at byte 34. It holds one row after another, and in a row first all bytes of the lowest bit plane, then the next plane (40 bytes each in low resolution, 80 in the others). To get screen memory, put the planes back into 2-byte words that take turns. A byte n below 128 means that n + 1 plain bytes follow; above 128, the next byte is repeated 257 - n times. PackBits normally ignores 128; RECOIL takes it as 129 times.

The 32 bytes at the end describe four moving ranges of colours, by the Atari-Forum Wiki. All are 2-byte numbers: 4 first colours, 4 last colours, 4 directions (0 left, 1 off, 2 right) and 4 delays. A delay is stored as 128 less the time in sixtieths of a second.

Each row is packed by itself. DEGAS Elite unpacks into a buffer of 40 bytes and crashes if a code goes past its end, so a writer must end a code at every 40 bytes.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/DEGAS_(software)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DEGAS_image), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [dexvert: `src/format/image/degasHi.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/degasHi.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 114
- [Wikipedia: DEGAS (software)](https://en.wikipedia.org/wiki/DEGAS_%28software%29)
- [deark: `formats.txt` line 203](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt#L203)
- [RECOIL: `recoil.fu` line 22491](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L22491) (`.suh` handled as a plain DEGAS picture)
- [pillow-degas](https://pypi.org/project/pillow-degas/)
- [archive.org: Degas Elite v1.1](https://archive.org/details/degas-elite-v1.1) (catalogue entry)
- [Atari Forum Wiki: DEGAS](https://temlib.org/AtariForumWiki/index.php/DEGAS_file_format) and [DEGAS Elite](https://temlib.org/AtariForumWiki/index.php/DEGAS_Elite_file_format) file formats
- [ST Picture Formats](https://temlib.org/AtariForumWiki/index.php/ST_Picture_Formats)
- [MultimediaWiki article](http://wiki.multimedia.cx/index.php?title=Degas)
- [Atari-Forum Wiki: DEGAS Elite Compressed](https://temlib.org/AtariForumWiki/index.php/DEGAS_Elite_Compressed_file_format)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
