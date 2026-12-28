---
id: colorix
name: "ColoRIX"
also_known_as: ["RIX", "EGA Paint"]
kinds: ["raster"]
extensions: ["sc?", "scf", "sci", "scr", "scx", "rix", "vmg"]
mime_types: []
platforms: ["DOS"]
developers: ["RIX SoftWorks"]
first_released: "<=1986"
date_basis: "sourced"
registry_ids:
  just_solve: "ColoRIX"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["rix"]
opened_by: "open tool"
status: researched
needs: []
---

# ColoRIX

ColoRIX, or RIX, is a raster image file format associated with the EGA Paint and ColoRIX VGA Paint applications for MS-DOS, developed by RIX SoftWorks. There are at least two versions of it.

## How to recognise it

Many filename extensions have been reported or observed. Most are listed below. Extensions beginning with "SC" are generally used for full-screen images, with the third letter a code for the screen mode.

| Ext. | Mode | Remarks |
|---|---|---|
| .RIX | ? | Used generically? |
| .SCA | ? |  |
| .SCB | ? |  |
| .SCC | ? |  |
| .SCD | 320x200x16 |  |
| .SCE | 640x200x16 |  |
| .SCF | 640x480x256 |  |
| .SCG | 800x600x16 |  |
| .SCI | 320x200x256 |  |
| .SCK | 320x400x256 |  |
| .SCL | 640x400x256 |  |
| .SCN | 800x600x256 |  |
| .SCO | 1024x768x256 |  |
| .SCP | 640x480x16 |  |
| .SCQ | 360x480x256 |  |
| .SCR | 640x350x16 |  |
| .SCT | 640x400x16 |  |
| .SCU | 1024x768x16 |  |
| .SCV | ? |  |
| .SCW | 640x350x256 |  |
| .SCX | ? | Seems to be used for various image sizes. |
| .SCY | ? |  |
| .SCZ | Text mode? |  |
| .VMG | Various | Default extension for non-fullscreen images saved by VGA Paint |

New (VGA Paint) format: Files begin with ASCII characters "`RIX3`".

Note that the VGA Paint distribution includes other files, in other formats, that also begin with "`RIX`", but have a different fourth byte. One of them, `RIX7`, is a slide show by rix-magic.

Uncompressed old format: There's no robust way to identify the format, though you could check the file size (exactly 112016 bytes for SCR format), and validate the palette.

Compressed old format: There's no easy way to identify the format, though it is possible to identify it by reading the file and checking for errors.

Names other tools give it: `ColoRIX bitmap`, `ColoRIX Image`, `deark: colorix`, `ColoRIX :rix:`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Old kind (EGA Paint) | <=1986 | No header; 16 colours | [deark](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/colorix.c), [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ColoRIX) |
| New kind (ColoRIX VGA Paint) | not found | Starts with `RIX3`, holds the size, 16 or 256 colours | as above |

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: RIX3 and the older SCR kind, including most compressed files |
| XnView | named in its format list, depth unknown |
| pv (run by dexvert, dos) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [ColoRIX VGA Paint 1.36](https://archive.org/details/colorix-vga-paint-1.36) (at Internet Archive)
- [ColoRIX VGA Paint](http://old-dos.ru/index.php?page=files&mode=files&do=show&id=6763) - Various versions at old-dos.ru
- RIXLATE.EXE - Format conversion utility for DOS, included with, e.g., ColoRIX VGA Paint 1.36
- EGA Paint, version "2001" (1986): <https://discmaster.textfiles.com/browse/29984/wbiz0000-0009/wbiz0004.tar/wbiz0004/EGAPAINT.ARC>
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [GrafX2](http://pulkomandy.tk/projects/GrafX2)

## Documentation

- [RIX File Format Summary](https://www.fileformat.info/format/rix/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [Picture format docs (of a number of formats including this one)](http://www.textfiles.com/programming/FORMATS/pix_fmt.txt)
- [Fallout 2 RIX File Format](http://falloutmods.wikia.com/wiki/RIX_File_Format)
- [ColoRIX compressed image format](https://entropymine.wordpress.com/2023/04/12/colorix-compressed-image-format/)
- [rix-magic](https://github.com/eloj/rix-magic/blob/6e6cea18a13247064d1b8b9748346f2ff8171e89/rix.magic), Eddy Jansson: rules for the program `file`, with the meaning of each bit in the header

### More links

- [EGA Paint ad in PC Magazine, Mar 10, 1987, p. 287](https://books.google.com/books?id=Y01EX9nPrTwC&lpg=PA3&pg=PA287#v=onepage&q&f=false)
- [RIX.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FRIX%2FRIX.TXT): description, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

- [VGARIX.ZIP](http://cd.textfiles.com/carousel344/015/VGARIX.ZIP) → *.SCI
- [SCF Samples](https://archive.org/details/disc-passage-countriesofthe-world-1991)
- [SDN¹ Plus](https://archive.org/details/SDN1__793) → demos/colorix.zip → *.SCF
- [Shareware Grab Bag](https://archive.org/details/shareware-grab-bag) → 008/egaslide.arc - EGA Slide, a component of EGA Paint (?). Includes some .SCR files in an old version of the format.
#### The Rolex demo
Apparently, RIX SoftWorks released a "Rolex" clock demo app that loads and displays an included (old-format) RIX file.
- [MS-DOS Shareware: ROLEX](https://archive.org/details/msdos_festival_ROLEX)
- [rolex.zip](http://cd.textfiles.com/swextrav1993/disk1/grprogs/rolex.zip)
And some people modified it to display a custom image. A few of these mods may be found by searching the [Internet Archive Software Collection](https://archive.org/details/software) for "rix softworks" (some may be NSFW).
- Other examples (compressed): [micky.zip](http://cd.textfiles.com/swextrav1993/disk1/grprogs/micky.zip), [tiggs.zip](http://cd.textfiles.com/swextrav1993/disk1/files/ega/tiggs.zip), [GARFY.ZIP](http://cd.textfiles.com/powerpakgold/GRAPHICS/GARFY.ZIP), [SMURF.ZIP](http://cd.textfiles.com/powerpakgold/GRAPHICS/SMURF.ZIP), [MEGCLOCK.ZIP](http://cd.textfiles.com/powerpakgold/GRAPHICS/MEGCLOCK.ZIP)
- Other examples (uncompressed): [buny.zip](http://cd.textfiles.com/swextrav1993/disk1/files/gamesb/buny.zip), [pinkp.zip](http://cd.textfiles.com/swextrav1993/disk1/files/ega/pinkp.zip), [TWEET.ZIP](http://cd.textfiles.com/powerpakgold/GRAPHICS/TWEET.ZIP), [USA_1.ZIP](http://cd.textfiles.com/powerpakgold/GRAPHICS/USA_1.ZIP), [EMIKO1.ZIP](http://cd.textfiles.com/powerpakgold/GRAPHICS/EMIKO1.ZIP)
- [dexvert samples: rix](https://sembiance.com/fileFormatSamples/image/rix/)

## Original software

- [ColoRIX VGA Paint 1.36](https://archive.org/details/colorix-vga-paint-1.36) (1990), for DOS

## Related formats

- [RIX Softworks font](../r/rix-softworks-font.md): fonts by the same maker
- [PCPaint PIC](../p/pcpaint-pic.md): another paint format for DOS

## Technical specification

From deark's source, the wiki and the [Encyclopedia of Graphics File Formats](https://www.fileformat.info/format/rix/egff.htm). In the new kind come after `RIX3` the width and the height (2 bytes each, low byte first), a byte for the palette (`AB` for 16 colours, `AF` for 256) and a byte for how the pixels are stored. In that byte, 80 means packed, 40 an extra block and 20 encrypted (all hexadecimal). The palette follows with 3 bytes for each colour, then the pixels.

The old kind has no header: 16 bytes of palette, then the pixels from byte 16 on. If the first byte is 80 or more, the file is packed.

The maker did not publish the packing, calling it "extremely complicated". The author of deark worked it out: the picture is cut into pieces, equal bytes in a row are shortened, and the result is written with a Huffman code. The table of that code is stored in front of the first piece.

### Packed pixels

From deark's source. Numbers have 2 bytes, low byte first.

- **Table**: the number of items, then the items, which form a tree. An item from 1000 to 10FF (hex) is a leaf, and its lower byte is the value. An even item from 2 to 0FFE is a fork. The branch for a 1 bit begins with the next item, and the branch for a 0 bit begins that many bytes after the end of the fork.
- **Pieces**: each has its packed length and then the codes, highest bit first. Each piece starts afresh.
- **Runs**: in the values that come out, 00 and FF are followed by a count, and stand for count + 1 equal bytes. All others stand for themselves.
- **256 colours only**: each byte is then combined by XOR with the byte before it. The byte before the first of a piece is 0.
- The last code of a piece can give a few bytes too many. deark keeps only as many as belong to the piece.

### Order of the pixels

If there is an extra block, it stands between the header and the palette, with its length in 2 bytes. The colours of the palette go from 0 to 63. The low 4 bits of the byte for the pixels are 0 for 256 colours, one byte each, and 4 for 16 colours. Those have four planes in each row, the lowest bit first, and the width is filled up to a multiple of 8.

By rix-magic, a set bit 7 in the byte for the palette means that there is one, with 2 to the power of (low 3 bits + 1) colours. Without it the pixels hold their colours directly, and the low 7 bits are the bits of a pixel. All values of the low 4 bits of the byte for the pixels are:

| Value | Order |
|---|---|
| 0 | one pixel after the other |
| 1 | planes in the order 0, 2, 1, 3 |
| 2 | planes |
| 3 | text |
| 4 | planes within each row |

The author of rix-magic has not seen programs that write 1 or 3, direct colours, an extra block or encryption.

The old kind is 640 × 350. Its palette has the numbers of 16 EGA colours, from 0 to 63. The four planes stand one after another, in the order 0, 2, 1, 3, and in a packed file each plane is one piece.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/ColoRIX>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ColoRIX), CC0
- [deark: `modules/colorix.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/colorix.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 93
- [dexvert: `src/format/image/rix.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/rix.js)
- [RIX File Format Summary](https://www.fileformat.info/format/rix/egff.htm)
- [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [Picture format docs (of a number of formats including this one)](http://www.textfiles.com/programming/FORMATS/pix_fmt.txt)
- [Fallout 2 RIX File Format](http://falloutmods.wikia.com/wiki/RIX_File_Format)
- [ColoRIX compressed image format](https://entropymine.wordpress.com/2023/04/12/colorix-compressed-image-format/)
- [rix-magic](https://github.com/eloj/rix-magic/blob/6e6cea18a13247064d1b8b9748346f2ff8171e89/rix.magic)
- [EGA Paint ad in PC Magazine, Mar 10, 1987, p. 287](https://books.google.com/books?id=Y01EX9nPrTwC&lpg=PA3&pg=PA287#v=onepage&q&f=false)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
