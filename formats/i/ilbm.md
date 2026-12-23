---
id: ilbm
name: "ILBM"
also_known_as: ["IFF-ILBM", "LBM", "Interleaved Bitmap", "HAM", "HAM6", "HAM8", "Hold-And-Modify", "Sliced HAM (SHAM)", "Extra Half-Brite (EHB)", "IFF ILBM multi-palette (PCHG, CTBL, Dynamic HiRes)", "Dynamic HAM", "Planar bitmap BBM (PC)", "Atari ST DEGAS Elite block"]
kinds: ["raster"]
extensions: ["iff", "lbm", "bbm", "ilbm", "pic", "ham", "ham6", "ham8", "sham", "dhr", "mp", "beam", "ehb", "bl1", "bl2", "bl3", "dr"]
mime_types: []
platforms: ["Amiga", "PC", "Atari ST/STE"]
developers: ["Electronic Arts"]
first_released: "1985"
date_basis: "sourced"
registry_ids:
  just_solve: "ILBM"
  pronom: ["fmt/338", "x-fmt/424", "x-fmt/301"]
  wikidata: ["Q2389386"]
  loc: []
  dexvert: ["iffILBM"]
opened_by: "library"
status: researched
needs: []
---

# ILBM

ILBM (or IFF-ILBM, or LBM) is a loosely-defined family of raster image file formats that use the [IFF](https://fileformats.archiveteam.org/wiki/IFF) container format. ILBM stands for InterLeaved BitMap.

It is also sometimes called IFF or Amiga IFF, though IFF more properly refers to the generic [IFF](https://fileformats.archiveteam.org/wiki/IFF) format on which ILBM is based.

As seems to be common practice, we consider ILBM to include some similar formats whose type identifier is not "ILBM", and which are not necessarily interleaved. We exclude formats that use incompatible variants of IFF.

ILBM files were widely used on Amiga computers, but are not limited to that platform. The format originated with the Deluxe Paint program from Electronic Arts.

## How to recognise it

The file begins with the ASCII string `FORM`, and has a type identifier at offset 8 that is usually `ILBM`. A `BMHD` chunk appears somewhere in the file, usually immediately after `ILBM`.

Some variants formats have a "FORM type" that is something other than `ILBM`, such as `PBM`, `ACBM`, `RGBN`, or `RGB8`.

Names other tools give it: `IFF InterLeaved BitMap`, `IFF data, ILBM interleaved image`, `Interchange File Format Interleaved Bitmap`, `IFF ILBM bitmap`, `IFF Packed Bitmap`, `image/x-ilbm`, `IFF ILBM (Generic)`, `deark: ilbm (IFF-ILBM)`, `deark: ilbm (IFF-PBM)`, `Amiga Interchange Format IFF/ILBM`, `IFF data, ACBM continuous image`, `IFF Amiga Contiguous BitMap`, `deark: ilbm (IFF-ACBM)`, `deark: ilbm (IFF-RGB8)`, `deark: ilbm (IFF-RGBN)`, `DCTV encoded ILBM bitmap`, `IFF Sliced HAM bitmap`, `IFF Newtek Dynamic HAM bitmap`, `IFF Palette Changes HAM bitMap`, `IFF Atari ST Interleaved bitmap`, `MandelBlitz IFF Mandelbrot bitmap`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Interchange File Format Interleaved Bitmap | not given | [fmt/338](https://pronom.nationalarchives.gov.uk/fmt/338) |
| ACBM Graphics | not given | [x-fmt/301](https://pronom.nationalarchives.gov.uk/x-fmt/301) |
| Deluxe Paint bitmap | not given | [x-fmt/424](https://pronom.nationalarchives.gov.uk/x-fmt/424) |

### Display modes

Pictures for the Amiga's special graphics modes are ordinary ILBM files.

| Mode | How to tell | Extensions | Date | Source |
|---|---|---|---|---|
| HAM, or HAM6 (Hold-And-Modify): all 4,096 colours of the Amiga at once | bit 11 of `CAMG` set, 6 bitplanes (rarely 5), 16 colours | `.ham`, `.ham6` | 1985 | [Wikipedia](https://en.wikipedia.org/wiki/Hold-And-Modify), ArchiveTeam wiki |
| HAM8: 262,144 colours, for the AGA graphics chips | bit 11 of `CAMG` set, 8 bitplanes (rarely 7), 64 colours | `.ham8` | 1992 | [Wikipedia](https://en.wikipedia.org/wiki/Advanced_Graphics_Architecture), ArchiveTeam wiki |
| Extra Half-Brite: 32 colours, and the same 32 at half brightness | bit 7 of `CAMG` set, 6 bitplanes, 32 colours | `.ehb` | not found | [Wikipedia](https://en.wikipedia.org/wiki/Amiga_Halfbrite_mode), ArchiveTeam wiki |
| Sliced HAM: 16 new colours for each line | a `SHAM` chunk | `.sham` | not found | [Wikipedia](https://en.wikipedia.org/wiki/Hold-And-Modify), [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L15935) |
| NewTek Dynamic HAM: new colours for each line | `CTBL` and `DYCP` chunks | see below | not found | ArchiveTeam wiki, TrID |
| the same layout as `CTBL` | a `BEAM` chunk | see below | not found | [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L15935) |
| Palette Changes: new colours where they are needed | a `PCHG` chunk | see below | not found | ArchiveTeam wiki, TrID |

For the pictures that change their colours from line to line, RECOIL lists the extensions `.dhr`, `.dr`, `.mp` and `.beam`, without saying which belongs to which chunk. RECOIL reads all of these modes. Other readers show them correctly only if they know the mode.

### Other names

- `.bbm` pictures on the PC are ILBM or PBM files. RECOIL lists them as "Planar bitmap" and reads them with its ordinary IFF decoder.
- Blocks cut out of a picture in [DEGAS Elite](../d/degas-image.md) for the Atari ST are ILBM files with the parts `BMHD`, `CMAP` and `BODY`: `.bl1` in low, `.bl2` in medium and `.bl3` in high resolution ([Atari Forum Wiki](https://temlib.org/AtariForumWiki/index.php/DEGAS_Elite_Block_file_format)).

### Related kinds with their own pages

[ACBM](../i/iff-acbm.md), [PBM](../i/iff-pbm.md), [RGB8 and RGBN](../i/iff-rgb8-rgbn.md), [HAM-E](../h/ham-e.md) and [DCTV](../d/dctv-digital-creations.md).

## What opens it

| Program | What it does |
|---|---|
| [pillow-netpbm](https://pypi.org/project/pillow-netpbm/) (Pillow plugin) | reads, if Netpbm's converters are installed |
| ImageMagick | reads and writes, with conditions |
| RECOIL | decodes the picture |
| deark | decodes the picture |
| netpbm ilbmtoppm | decodes the picture |
| ffmpeg | decodes the picture |
| vibe2png (AI-written decoder in dexvert) | decodes the picture |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [Irfanview](https://www.irfanview.com/) with FORMATS [plugin](https://www.irfanview.com/plugins.htm) 4.36 or more recent
- [libilbm](https://github.com/svanderburg/libilbm)
- [FFmpeg](https://fileformats.archiveteam.org/wiki/FFmpeg)
- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick)
- [abydos](http://snisurset.net/code/abydos/)
- [iff-convert](http://www.boomerangsworld.de/cms/tools/iff-convert.html)
- [vibe2png:iffILBM](https://github.com/Sembiance/dexvert/tree/master/bin/vibe2png/iffILBM)

## Documentation

- ["ILBM" IFF Interleaved Bitmap](https://1fish2.github.io/IFF/IFF%20docs%20with%20Commodore%20revisions/ILBM.pdf) - January 17, 1986 (CRNG data updated Oct, 1988 by Jerry Morrison) (Appendix E added and CAMG data updated Oct, 1988 by Commodore-Amiga, Inc.)
- ["ILBM" IFF Interleaved Bitmap](http://wiki.amigaos.net/wiki/ILBM_IFF_Interleaved_Bitmap), from the AmigaOS Documentation Wiki
- ["ILBM" IFF Interleaved Bitmap](http://www.textfiles.com/programming/FORMATS/ilbm) - January 17, 1986
- [ModdingWiki: LBM Format](http://www.shikadi.net/moddingwiki/LBM_Format)
- [ST Picture Formats](https://temlib.org/AtariForumWiki/index.php/ST_Picture_Formats)
- [Picture format docs (of a number of formats including DeluxePaint LBM/IFF)](http://www.textfiles.com/programming/FORMATS/pix_fmt.txt)
- [IFF File Format Summary](https://www.fileformat.info/format/iff/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [FORM RGBN and FORM RGB8](http://www.fileformat.info/format/tddd/spec/dcee369361fe4eea875223dd04ab339d/view.htm)
- [libilbm / doc](https://github.com/svanderburg/libilbm/tree/master/doc)
- [ILBM64](http://aminet.net/package/docs/misc/ILBM64) - An extension to support 16 bits/sample

### More links

- [ILBM](https://en.wikipedia.org/wiki/ILBM)
- [Intro to Amiga IFF ILBM Files and Amiga Viewmodes](http://www.textfiles.com/programming/AMIGA/iff.txt)
- [Hold-And-Modify](https://en.wikipedia.org/wiki/Hold-And-Modify)
- [Amiga Halfbrite mode](https://en.wikipedia.org/wiki/Amiga_Halfbrite_mode)
- [Previously Unknown Warhol Works Discovered on Floppy Disks from 1985](http://studioforcreativeinquiry.org/events/warhol-discovery)
- [Detailed report on the Warhol graphic recovery (PDF)](http://studioforcreativeinquiry.org/public/warhol_amiga_report_v10.pdf)
- [Wikipedia: Hold-And-Modify](https://en.wikipedia.org/wiki/Hold-And-Modify)
- [Wikipedia: Hold-And-Modify](https://en.wikipedia.org/wiki/Hold-And-Modify), about SHAM
- [Wikipedia: Extra Half Brite](https://en.wikipedia.org/wiki/Amiga_Halfbrite_mode)
- [RECOIL: list of formats](https://recoil.sourceforge.net/formats.html)
- [Atari Forum Wiki: DEGAS Elite Block](https://temlib.org/AtariForumWiki/index.php/DEGAS_Elite_Block_file_format)

## Samples

- <ftp://ftp.back2roots.org/pub/amigascne/Gfx/pics/>
- <http://cd.textfiles.com/zoom2/graphics/clipart/> ...
- <http://cd.textfiles.com/megamedia1/> .../*.IFF
- <http://cd.textfiles.com/megamedia2/IMAGES/CARS/IFF24/>
- <https://samples.libav.org/image-samples/ASH.LBM> - a PBM file
- <https://github.com/mtuomi/SecondReality> .../*.LBM - PBM files
- <http://www.fileformat.info/format/iff/sample/index.htm>
- [pl_pix.lha](http://aminet.net/misc/sci/pl_pix.lha) → Plan_pix.lha → *.pic (ACBM)
- [Hardwired1a.lha](ftp://ftp.cs.tu-berlin.de/pub/aminet/pix/art/Hardwired1a.lha) (Extra-Halfbrite)
- [neworld.iff](http://cd.textfiles.com/crawlycrypt1/tt/iffloadr/neworld.iff) (VDAT)
- <http://cd.textfiles.com/fishandmore/More/Graphics/Pictures/Sham/> (SHAM)
- [dexvert samples: iffILBM](https://sembiance.com/fileFormatSamples/image/iffILBM/)

## Original software

None recorded yet.

## Related formats

- [ANIM](https://fileformats.archiveteam.org/wiki/ANIM)
- [BRS (Whale's Voyage)](../b/brs-whale-s-voyage.md)
- [Command Simulations ILBM](../c/command-simulations-ilbm.md)
- [NEOchrome Master](../n/neochrome-master.md)
- [DEGAS](../d/degas-image.md): whole pictures from the same program

## Technical specification

What the ArchiveTeam wiki says:

### Terminology

Be aware that terms such as interleaved, planar, and contiguous are ambiguous. In ILBM jargon, they tend to mean the exact opposite of what they mean with respect to most other image formats. By most definitions of the terms, ILBM would ironically be considered to be planar, ACBM to be even more planar, and PBM to be contiguous.

### Notes

When "lost" computer graphics created by Andy Warhol on an Amiga computer were discovered and converted by retrocomputing buffs at the Carnegie Mellon University Computer Club in 2013, some of them were found to be in a slight variant of the ILBM format, with a .pic extension.

### Format details

#### Compression

The image compression algorithm is indicated by a coded integer. The known compression types are 0 for no compression, 1 for [PackBits](https://fileformats.archiveteam.org/wiki/PackBits), and 2 for a special "vertical" RLE format (see VDAT, below).

#### Color cycling

Some ILBM images are designed to be animated using palette color cycling, as indicated by `CRNG` chunks or other mechanisms. Many image viewers and converters don't support this feature.

#### Aspect ratio

Many ILBM images were designed for graphics modes having non-square pixels, so they will look squished if displayed directly on a modern computer. Fortunately, there is an "aspect ratio" field (and sometimes other fields, such as a `DPI` chunk), which can supply the information needed to unsquish them. Unfortunately, though this field is usually correct, it is incorrect in a significant minority of files. For example, it may contain the reciprocal of the correct value, or it may be based on the shape of the image as a whole, instead of the shape of a pixel. There is probably no perfect solution to this problem.

#### Palette precision

Some viewers appear to display some ILBM images slightly too dark. For example, the whitest white may be (240,240,240) instead of (255,255,255). This happens because, though the palette in an ILBM file always has 8 bits of precision per sample, some graphics modes did not use all 8. Encoders targeting such modes would sometimes carelessly set the low (usually 4) bits to zero. Some ILBM viewers try to detect this situation, and correct for it.

### Special types of ILBM

The plain ILBM format is reasonably well standardized. This section describes some of the other ILBM formats.

#### Hold-and-Modify

Hold-and-Modify (HAM) images are designed to work with the Amiga's oddball Hold-and-Modify graphics modes. There are two main kinds of HAM images: HAM6 (6 bits per pixel) and HAM8 (8 bits per pixel). The term HAM sometimes refers just to HAM6.

It is usually said that HAM6 supports up to 4096 different colors in an image, and HAM8 supports 262,144. This is probably true with regard to the actual Amiga graphics modes, but some not-so-carefully-written ILBM specifications imply that more colors are possible. Not that it matters much, because the real limitation is that, for each pixel, there are at most 64 or 256 available colors.

##### HAM6

HAM6 files have bit 11 of the `CAMG` chunk set, 6 planes (rarely 5), and 16 palette colors.

Reportedly, some HAM6 files are missing the `CAMG` chunk. A file with no `CAMG` chunk, 6 bit planes, and 16 palette colors is probably HAM6.

##### HAM8

HAM8 files have bit 11 of the `CAMG` chunk set, 8 planes (rarely 7), and 64 palette colors.

##### Multi-palette HAM

There are at least three extended HAM formats designed to take advantage of the Amiga's ability to make changes to the palette in the middle of an image:
- SHAM (Sliced HAM) - Uses a `SHAM` chunk.
- CTBL (Newtek Dynamic Ham) - Uses `CTBL` and `DYCP` chunks.
- PCHG - Uses a `PCHG` (Palette Changes) chunk.

##### HAM-E

HAM-E (or HAME) is a format designed to work with particular video hardware from Black Belt Systems. Identifying an ILBM file as HAM-E is difficult; it can apparently only be done by looking for a special signature near the beginning of the pixel data. HAM-E files are structurally valid ILBM files, but will be displayed as garbage by viewers that don't support HAM-E.

#### Extra-Halfbrite

Extra-Halfbrite (EHB) images are designed to work with the Amiga's Halfbrite graphics mode. They have 6 planes, but only 32 colors in the palette. In effect, the palette should be assumed to have an additional 32 colors that are half as bright as the first 32.

Extra-Halfbrite files are identified by bit 7 of the `CAMG` chunk being set.

#### Deep images

Non-paletted (for example, 24-bit RGB) ILBM images are sometimes called "deep images". This is not to be confused with [IFF-DEEP](../i/iff-deep.md), a different format.

#### PBM

PBM (Planar BitMap) files have FORM type of `PBM` instead of `ILBM`. Each pixel is stored contiguously, and there is only a single plane. PBM was mainly used on the [MS-DOS](https://fileformats.archiveteam.org/wiki/MS-DOS) platform.

This is not to be confused with [Netpbm's PBM format](https://fileformats.archiveteam.org/wiki/Netpbm_formats).

#### ACBM

ACBM (Amiga Contiguous Bitmap) is a variant of ILBM designed to be used efficiently by AmigaBASIC. The image is separated into bit-planes and then rows, instead of rows and then bit-planes.

The "FORM type" is `ACBM` (instead of `ILBM`), and instead of a `BODY` chunk there is an `ABIT` chunk.

#### RGBN and RGB8

RGBN (12-bit RGB) and RGB8 (24-bit RGB) were used by Impulse's Silver and Turbo Silver programs (see also [TDDD](https://fileformats.archiveteam.org/wiki/TDDD)). Images are normally labeled as having 13 planes (RGBN) or 25 planes (RGB8), and compression method 3 or 4.

#### VDAT

In the ILBM variant we're calling VDAT (reportedly used by "the ST version of DPAINT"), instead of raw image data, the `BODY` chunk contains a sequence of `VDAT` chunks. It uses compression type 2. The format is similar, but not identical, to that used in [Tiny Stuff](../t/tiny-stuff.md) files.

#### DCTV

DCTV is a format designed to work with particular video hardware from Digital Creations. Like HAM-E, identifying an ILBM file as DCTV is difficult; it can apparently only be done by looking for a special signature near the beginning of the pixel data. DCTV files are structurally valid ILBM files, but will be displayed as garbage by viewers that don't support DCTV.

#### NEOchrome Master

Uses a `RAST` chunk. Refer to [NEOchrome Master](../n/neochrome-master.md).

### How the display modes work

From Wikipedia and [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L15935).

- HAM6: each pixel has 6 bits. If the top two are 0, the other four choose one of 16 colours. Otherwise they are a new value for red, green or blue, and the rest stays as in the pixel to the left.
- HAM8: the same, but with 6 bits for the value, so there are 64 colours to choose from.
- Extra Half-Brite: the first five bits of a pixel choose one of the 32 colours. If the sixth is set, the colour is half as bright.
- `SHAM`: two zero bytes and then 32 bytes for each line, 16 colours with 2 bytes each. RECOIL knows two kinds: new colours for each line, or for every second line of a picture with twice as many lines.
- `CTBL`: the same number of colours for every line, with 2 bytes each.
- `PCHG`: only the changes.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/ILBM>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ILBM), CC0
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) (decoder source; formats.xml entry)
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 348
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [dexvert: `src/format/image/iffILBM.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/iffILBM.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 40
- Date of IFF ILBM HAM / HAM6: <https://en.wikipedia.org/wiki/Hold-And-Modify>
- [recoil: `recoil.fu` line 15935](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L15935)
- [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ILBM)
- Date of IFF ILBM HAM8: [Wikipedia: Advanced Graphics Architecture](https://en.wikipedia.org/wiki/Advanced_Graphics_Architecture) (the graphics chips that brought the mode)
- [Wikipedia: Hold-And-Modify](https://en.wikipedia.org/wiki/Hold-And-Modify)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (IFF Sliced HAM bitmap)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (IFF Newtek Dynamic HAM bitmap)
- [Wikipedia: Amiga Halfbrite mode](https://en.wikipedia.org/wiki/Amiga_Halfbrite_mode)
- [Atari Forum Wiki: DEGAS Elite Block](https://temlib.org/AtariForumWiki/index.php/DEGAS_Elite_Block_file_format)
