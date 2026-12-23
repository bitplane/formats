---
id: picture-packer
name: "Picture Packer"
also_known_as: []
kinds: ["raster"]
extensions: ["pp1", "pp2", "pp3", "pac"]
mime_types: []
platforms: ["Atari"]
developers: []
first_released: "1992"
date_basis: "sourced"
registry_ids:
  just_solve: "Picture Packer"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["picturePacker", "picturePackerDAJ"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Picture Packer

Picture Packer refers to the native graphics format of the Picture Packer graphics utility for Atari computers.

There are three types of files: "PP1" (low resolution), "PP2" (medium), and "PP3" (high). PP2 is identical to standard [STOS packed screen](../s/stos-packed-screen.md) format, while PP1 and PP3 are incompatible variants.

See [STOS packed screen](../s/stos-packed-screen.md) for more information relevant to Picture Packer format.

## How to recognise it

Names other tools give it: `Picture Packer bitmap`, `deark: stos (STOS Packed Screen / Picture Packer)`, `deark: stos_pp`, `deark: stos_daj (STOS Packed Screen / Picture Packer)`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark (C, open source) | decodes the picture: modules stos_pp1, stos_pp2, stos_pp3 and stos_daj |
| abydos (C, open source) | decodes the picture: listed separately for low, medium and high resolution |
| konvertor (run by dexvert, win7) | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Picture Packer](http://cd.textfiles.com/geminiatari/FILES/GRAPHICS/UTILITY/PIC_PACK/)
- [abydos](http://snisurset.net/code/abydos/)
- [deark](https://entropymine.com/deark/)

#### ST2BMP

A [ST2BMP](http://www.atari-wiki.com/index.php/ST2BMP) program exists that can convert these files (and many others) into BMP. Unfortunately the only place the program and it's source code was uploaded to was the [Atari Forum](http://www.atari-forum.com/viewtopic.php?p=177293) which has been offline and "under maintenance" for quite some time. WayBack machine has an archive of the [forum page](https://web.archive.org/web/20130217085228/http://www.atari-forum.com/viewtopic.php?p=177293) but sadly the program and source was uploaded as an attachment, which required user registration. Over on this [English Amiga Board thread](http://eab.abime.net/showthread.php?t=78790) there were folks discussing it.

## Documentation

### More links

- <http://snisurset.net/code/abydos/picturepacker.html>
- [ST Picture Formats](https://temlib.org/AtariForumWiki/index.php/ST_Picture_Formats)

## Samples

- <http://cd.textfiles.com/geminiatari/FILES/GRAPHICS/UTILITY/PIC_PACK/PICTURES/>
- [dexvert samples: picturePacker](https://sembiance.com/fileFormatSamples/image/picturePacker/)
- [dexvert samples: picturePackerDAJ](https://sembiance.com/fileFormatSamples/image/picturePackerDAJ/)
- plus 3 DAJ
- [dexvert samples: picturePackerLowRes](https://sembiance.com/fileFormatSamples/image/picturePackerLowRes/)
- [dexvert samples: picturePackerMedRes](https://sembiance.com/fileFormatSamples/image/picturePackerMedRes/)
- [dexvert samples: picturePackerHiRes](https://sembiance.com/fileFormatSamples/image/picturePackerHiRes/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Picture_Packer>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Picture_Packer), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt)
- [abydos' format list](http://snisurset.net/code/abydos/)
- [dexvert: `src/format/image/picturePacker.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/picturePacker.js)
