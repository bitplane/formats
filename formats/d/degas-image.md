---
id: degas-image
name: "DEGAS image"
also_known_as: []
kinds: ["raster"]
extensions: ["pi1", "pi2", "pi3", "suh", "pc1", "pc2", "pc3"]
mime_types: []
platforms: ["Atari ST/STE"]
developers: []
first_released: "1985"
date_basis: "sourced"
registry_ids:
  just_solve: "DEGAS image"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["degasHi", "degasHiPI", "degasLow", "degasLowPI", "degasMed", "degasMedPI"]
opened_by: "library"
status: draft
needs: ["versions", "specification"]
---

# DEGAS image

DEGAS image refers to a family of raster graphics formats associated with the DEGAS (or D.E.G.A.S., for Design & Entertainment Graphic Arts System) and DEGAS Elite paint programs for Atari ST.

The compressed formats use [PackBits](https://fileformats.archiveteam.org/wiki/PackBits) compression.

## How to recognise it

Names other tools give it: `DEGAS hi-res compressed bitmap`, `Degas (High Resolution - RLE) :degas:`, `DEGAS hi-res bitmap`, `Degas (High Resolution) :degas:`, `DEGAS low-res compressed bitmap`, `Degas (Low Resolution - RLE) :degas:`, `Degas (Low Resolution) :degas:`, `DEGAS med-res compressed bitmap`, `Degas (Medium Resolution - RLE) :degas:`, `DEGAS med-res bitmap`, `Degas (Medium Resolution) :degas:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow plugin (third party) | reads |
| RECOIL | decodes the picture |
| netpbm pi1toppm pi3topbm pc1toppm | decodes the picture |
| wuimg | decodes the picture |
| abydosconvert | decodes the picture |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)
- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm): pi1toppm, pi3topbm, pc1toppm
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [Tom's Editor](https://fileformats.archiveteam.org/wiki/Tom%27s_Editor)
- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)
- [deark](https://entropymine.com/deark/)
- [abydos](http://snisurset.net/code/abydos/)
- [pillow-degas](https://bitplane.net/dev/python/pillow-degas/) - Pillow plugin for Python

## Documentation

### More links

- [ST Picture Formats](https://temlib.org/AtariForumWiki/index.php/ST_Picture_Formats)
- [MultimediaWiki article](http://wiki.multimedia.cx/index.php?title=Degas)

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

None recorded yet.

## Related formats

Other DEGAS formats:
- [DEGAS Elite icon](../d/degas-elite-icon.md) (.ICN)
- DEGAS Elite block (.BL1, .BL2, .BL3): These files are in [ILBM](../i/ilbm.md) format, with an unusual file extension. ([examples](http://cd.textfiles.com/806atari/401-500/438/DEGELITE/BLOCKS/))
- [DEGAS Elite brush](../d/degas-elite-brush.md) (.BRU) ([examples](http://cd.textfiles.com/806atari/401-500/438/DEGELITE/BRUSHES/))
- DEGAS Elite fill pattern (.FIL, .FI1, .FI2) ([examples](http://cd.textfiles.com/806atari/401-500/438/DEGELITE/FILLS/))
- [Extended DEGAS image](../e/extended-degas-image.md) (.PI4, .PI5, .PI6, .PI7, .PI8, .PI9)

See also:
- [Atari ST color palette](https://fileformats.archiveteam.org/wiki/Atari_ST_color_palette)

## Technical specification

Not written yet.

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

## Open questions and notes

- covers .pi1 to .pi3 and .pc1 to .pc3
- the Extended DEGAS kinds are not listed

## Sources

- Date: <https://en.wikipedia.org/wiki/DEGAS_(software)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DEGAS_image), CC0
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) (decoder source; formats.xml entry)
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [dexvert: `src/format/image/degasHi.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/degasHi.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 114
- `sources/p3/plug/pillow-degas` (survey file; public link needed) (degas_image.py)
