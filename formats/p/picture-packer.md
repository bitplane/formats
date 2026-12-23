---
id: picture-packer
name: "Picture Packer"
also_known_as: []
kinds: ["raster"]
extensions: ["pp1", "pp2", "pp3", "pac"]
mime_types: []
platforms: ["Atari ST"]
developers: ["Jeff Prieb"]
first_released: "1992"
date_basis: "sourced"
registry_ids:
  just_solve: "Picture Packer"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["picturePacker", "picturePackerDAJ"]
opened_by: "open tool"
status: researched
needs: []
---

# Picture Packer

Picture Packer refers to the native graphics format of the Picture Packer graphics utility for Atari computers.

There are three types of files: "PP1" (low resolution), "PP2" (medium), and "PP3" (high). PP2 is identical to standard [STOS packed screen](../s/stos-packed-screen.md) format, while PP1 and PP3 are incompatible variants.

See [STOS packed screen](../s/stos-packed-screen.md) for more information relevant to Picture Packer format.

## How to recognise it

Begins `06 07 19 63`, the same as a STOS packed screen.

## Versions and variants

| Extension | Resolution | Source |
|---|---|---|
| `.pp1` | low, 320x200 | [abydos](http://snisurset.net/code/abydos/picturepacker.html) |
| `.pp2` | medium, 640x200 | same |
| `.pp3` | high, 640x400 | same |
| `.daj` | a variant deark reads with its own module | [deark](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt#L730) |

## What opens it

| Program | What it does |
|---|---|
| deark (C, open source) | decodes the picture: modules stos_pp1, stos_pp2, stos_pp3 and stos_daj |
| abydos (C, open source) | decodes the picture: listed separately for low, medium and high resolution |
| konvertor (run by dexvert, win7) | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Picture Packer](http://cd.textfiles.com/geminiatari/FILES/GRAPHICS/UTILITY/PIC_PACK/)

#### ST2BMP

A [ST2BMP](http://www.atari-wiki.com/index.php/ST2BMP) program exists that can convert these files (and many others) into BMP. Unfortunately the only place the program and it's source code was uploaded to was the [Atari Forum](http://www.atari-forum.com/viewtopic.php?p=177293) which has been offline and "under maintenance" for quite some time. WayBack machine has an archive of the [forum page](https://web.archive.org/web/20130217085228/http://www.atari-forum.com/viewtopic.php?p=177293) but sadly the program and source was uploaded as an attachment, which required user registration. Over on this [English Amiga Board thread](http://eab.abime.net/showthread.php?t=78790) there were folks discussing it.

## Documentation

### More links

- <http://snisurset.net/code/abydos/picturepacker.html>
- [ST Picture Formats](https://temlib.org/AtariForumWiki/index.php/ST_Picture_Formats)
- [Atari Forum Wiki: Picture Packer file format](https://temlib.org/AtariForumWiki/index.php/Picture_Packer_file_format)

## Samples

- <http://cd.textfiles.com/geminiatari/FILES/GRAPHICS/UTILITY/PIC_PACK/PICTURES/>
- [dexvert samples: picturePacker](https://sembiance.com/fileFormatSamples/image/picturePacker/)
- [dexvert samples: picturePackerDAJ](https://sembiance.com/fileFormatSamples/image/picturePackerDAJ/)
- plus 3 DAJ
- [dexvert samples: picturePackerLowRes](https://sembiance.com/fileFormatSamples/image/picturePackerLowRes/) (dead link, no archived copy found)
- [dexvert samples: picturePackerMedRes](https://sembiance.com/fileFormatSamples/image/picturePackerMedRes/) (dead link, no archived copy found)
- [dexvert samples: picturePackerHiRes](https://sembiance.com/fileFormatSamples/image/picturePackerHiRes/) (dead link, no archived copy found)

## Original software

None recorded yet.

## Related formats

- [STOS packed screen](../s/stos-packed-screen.md): the format it copies
- [STOS memory bank](../s/stos-memory-bank.md): the usual container for that format

## Technical specification

The program, written in STOS Basic, packs every picture with STOS's own command as if it were in medium resolution. So the header always says medium, and only the extension tells the real resolution. The packing cuts the picture into slices and stores each bitplane separately.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Picture_Packer>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Picture_Packer), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt)
- [abydos' format list](http://snisurset.net/code/abydos/)
- [dexvert: `src/format/image/picturePacker.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/picturePacker.js)
- <http://snisurset.net/code/abydos/picturepacker.html>
- [deark: `modules/mbk.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/mbk.c)
