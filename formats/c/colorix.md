---
id: colorix
name: "ColoRIX"
also_known_as: []
kinds: ["raster"]
extensions: ["sc?", "scf", "sci", "scr", "scx", "rix", "vmg"]
mime_types: []
platforms: ["DOS"]
developers: []
first_released: "<=1986"
date_basis: "sourced"
registry_ids:
  just_solve: "ColoRIX"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["rix"]
opened_by: "open tool"
status: draft
needs: ["versions"]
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

Note that the VGA Paint distribution includes other files, in other formats, that also begin with "`RIX`", but have a different fourth byte.

Uncompressed old format: There's no robust way to identify the format, though you could check the file size (exactly 112016 bytes for SCR format), and validate the palette.

Compressed old format: There's no easy way to identify the format, though it is possible to identify it by reading the file and checking for errors.

Names other tools give it: `ColoRIX bitmap`, `ColoRIX Image`, `deark: colorix`, `ColoRIX :rix:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: RIX3 and the older SCR kind, including most compressed files |
| XnView | named in its format list, depth unknown |
| pv (run by dexvert, dos) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [ColoRIX VGA Paint 1.36](https://archive.org/details/colorix-vga-paint-1.36) (at Internet Archive)
- [ColoRIX VGA Paint](http://old-dos.ru/index.php?page=files&mode=files&do=show&id=6763) - Various versions at old-dos.ru
- RIXLATE.EXE - Format conversion utility for DOS, included with, e.g., ColoRIX VGA Paint 1.36
- EGA Paint, version "2001" (1986): <https://discmaster.textfiles.com/browse/29984/wbiz0000-0009/wbiz0004.tar/wbiz0004/EGAPAINT.ARC>
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [GrafX2](http://pulkomandy.tk/projects/GrafX2)
- [deark](https://entropymine.com/deark/)

## Documentation

- [RIX File Format Summary](https://www.fileformat.info/format/rix/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [RIX image File Format](https://www.fileformat.info/format/rix/spec/e384b123f2bf49108c71b7a3d595bfc8/view.htm)
- [Picture format docs (of a number of formats including this one)](http://www.textfiles.com/programming/FORMATS/pix_fmt.txt)
- [Fallout 2 RIX File Format](http://falloutmods.wikia.com/wiki/RIX_File_Format)
- [ColoRIX compressed image format](https://entropymine.wordpress.com/2023/04/12/colorix-compressed-image-format/)

### More links

- [EGA Paint ad in PC Magazine, Mar 10, 1987, p. 287](https://books.google.com/books?id=Y01EX9nPrTwC&lpg=PA3&pg=PA287#v=onepage&q&f=false)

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

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

The "new" format (with "RIX3" signature) has a 10-byte header, then an optional and rare "extension block", then a color palette, then the image data. If the image is compressed, the high bit of the byte at offset 9 is set.

The "old" format lacks the header. If the image is compressed, the high bit of the first byte of the file is set. The low 6 bits of the first 16 bytes are an EGA-style color palette. The image data starts at offset 16.

Both old and new ColoRIX files may optionally be compressed, using a fairly complex compression scheme. The compression scheme starts by splitting the image data into one or more segments. For 256-color images only, an [XOR](https://fileformats.archiveteam.org/wiki/Exclusive_Or) filter is applied. Then comes [run-length encoding](https://fileformats.archiveteam.org/wiki/run-length_encoding), followed by [Huffman coding](https://fileformats.archiveteam.org/wiki/Huffman_coding). It is vaguely similar to [Squeeze](https://fileformats.archiveteam.org/wiki/Squeeze), though the details are different.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/ColoRIX>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ColoRIX), CC0
- [deark: `modules/colorix.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/colorix.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 93
- [dexvert: `src/format/image/rix.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/rix.js)
