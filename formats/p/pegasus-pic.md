---
id: pegasus-pic
name: "Pegasus PIC"
also_known_as: []
kinds: ["raster"]
extensions: ["pic", "kqp"]
mime_types: []
platforms: ["Windows"]
developers: ["Pegasus Imaging"]
first_released: "<=1995"
date_basis: "sourced"
registry_ids:
  just_solve: "Pegasus PIC"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["versions", "reverse engineering", "specification"]
---

# Pegasus PIC

Pegasus PIC is a raster graphics format associated with some products from Pegasus Imaging Corporation. It may also be known as Pegasus JPEG, or PIC JPEG. It was also rebranded in some form as [Konica Quality Photo](../k/kqp.md) (KQP). Format is proprietary from Pegasus, branded under the ePic name. (source: <https://web.archive.org/web/19990224220644/http://www.jpg.com/imagetech_epic.htm>) Now owned by Accusoft and not distributed. (source: <https://www.accusoft.com/products/sdks/pictools-photo/>)

PIC format is an incompatible extension of [BMP](../b/bmp.md).

This article is about the format that starts with a BMP-like header. For the format with signature "`PIC2`", see [Pegasus PIC2](../p/pegasus-pic2.md).

## How to recognise it

Known PIC/KQP files start with ASCII "`BM`". They have `44 00 00 00` at offset 14, indicating a BMP "INFOHEADER" size of 68. They have `4a 50 45 47` ("`JPEG`") at offset 30.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| PICTools (Accusoft) | read and wrote it; commercial, no longer sold |
| XnView MP | reads files renamed to `.kqp`, once "Show all graphic formats" is on |
| deark | listed by the ArchiveTeam wiki |

This comes from an independent secondary source. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [PICView 2](https://web.archive.org/web/19961108232018/http://jpg.com:80/zips/pv2.zip)
- PICView v3.21 (Windows 3.x software): [Especial Internet: Lo Mejor Del Shareware](https://archive.org/details/especial-internet-lo-mejor-del-shareware) → WIN/GRAPHICS/PICVIEW.ZIP
- [Graphic Workshop for Windows 1.1u](http://cd.textfiles.com/simtel/simtel9606/WIN3/GRAPHICS/GWSWN11U.ZIP) (Windows 3.x software)

## Documentation

- [Obsolete Thor: ePic](https://preservation.tylerthorsted.com/2024/07/05/epic/), July 2024: takes a file apart byte by byte
- [Pegasus: ePIC](https://web.archive.org/web/19990224220644/http://www.jpg.com/imagetech_epic.htm), archived

## Samples

- [picsaver.zip](http://cd.textfiles.com/cream/cream11/cream11-01/image/picsaver.zip) → *.PIC
- [Especial Internet: Lo Mejor Del Shareware](https://archive.org/details/especial-internet-lo-mejor-del-shareware) → WIN/GRAPHICS/PICVIEW.ZIP → PICS/*.PIC (must be installed, or extracted from PICVIEW.Z)
- [Net Power 3 97](https://archive.org/details/net-power-3-97) → NetPower_3-97.mdf → nettools/graphics/jpg/picsaver/*.pic
See also [KQP](../k/kqp.md).

## Original software

- PICView 2 and 3.21; Windows 16-bit; viewer; the format owner's own
- Where: no copy found by title on archive.org
- Best starting point available: only a viewer or converter
- Remark: PICPress, which writes the format, is known in demo form

## Related formats

- [KQP](../k/kqp.md): the same format, licensed to Konica
- [Pegasus PIC2](../p/pegasus-pic2.md): the later format
- [JPEG](../j/jpeg.md): most of a JPEG file sits inside

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Discussion

Though the PICView software gives the impression that they are different formats, it's not clear that there is any distinction between PIC and [KQP](../k/kqp.md). If there is a difference, it could be that KQP is a restricted profile of PIC, and/or that KQP files are the ones that lack a JPEG "DHT" segment.

### Format details

A PIC file contains embedded [JPEG](../j/jpeg.md) data, but it lacks the critical DQT segment(s), and may lack DHT segment(s), so it can't just be extracted as a standard JPEG file. PIC format compression  replaces the JPEG Huffman encoder with the proprietary ELS entropy encoder (source: <https://web.archive.org/web/20120523022533/http://accusoft.com/technology/elscoder.pdf>) for 15% more compression.

#### Notes on decoding

The following information is not based on official sources. It may be wrong or incomplete.

If the PIC file does not contain a DHT (Huffman table definition) segment, use the example tables given in the JPEG specification (T.81 section K.3.3; see [JPEG](../j/jpeg.md)). These may also be found in the IJG libjpeg source code, in the file jcparam.c (see [JPEG](../j/jpeg.md)).

To construct suitable quantization tables (DQT segment), start with example luminance and chrominance tables given in the JPEG specification (T.81 section K.1). These may also be found in the IJG libjpeg source code, in the files jcparam.c and wizard.txt. They will likely be used if you create a new JPEG file with "`cjpeg -quality 50`".

Scale each value in each table by a certain factor. A PIC file should contain an APP1 segment whose data begins with the signature "`PIC\0`". The second byte after the signature is a code for the luminance, and the third is a code for the chrominance.

The scale factor for the luminance table is (approximately?) the luminance code divided by 32. Likewise for the chrominance table.

## Open questions and notes

- Other work: PNGCrushCS open issue #572 (Pegasus PIC (PIC/PIC2 JPEG variants))

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Pegasus_PIC>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Pegasus_PIC), CC0
- <https://newsgroup.xnview.com/viewtopic.php?p=172585>
- <https://preservation.tylerthorsted.com/2024/07/05/epic/>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Pegasus PIC bitmap)
