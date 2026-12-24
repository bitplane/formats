---
id: newicons
name: "NewIcons"
also_known_as: ["NewIcon"]
kinds: ["icon or cursor"]
extensions: ["info"]
mime_types: []
platforms: ["Amiga"]
developers: ["Eric Sauvageau", "Phil Vedovatti"]
first_released: "~1996"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "NewIcons"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["newIcon"]
opened_by: "library"
status: researched
needs: ["date"]
---

# NewIcons

Icons for Amiga computers with more colours than the system's own. They come with the program NewIcons by Eric Sauvageau and Phil Vedovatti. The picture is hidden as text in an ordinary [Amiga icon](../a/amiga-workbench-icon.md).

## How to recognise it

Begins with `E3 10`, like every Amiga icon. Somewhere in the file there is the text `*** DON'T EDIT THE FOLLOWING LINES!! ***`. A file may also have newer parts of the [GlowIcons](../g/glowicons.md) kind.

Names other tools give it: `Amiga NewIcon`, `deark: amigaicon (Amiga Workbench Icon, NewIcons)`.

## Versions and variants

No versions of the format itself were found. The program is mentioned in a magazine in May 1995, and version 4 in 1997. Version 4.6 is from June 1999.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the icons |
| [amigainfo](https://pypi.org/project/amigainfo/) (Pillow plugin) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Amiga Icon Formats](http://www.evillabs.net/index.php/Amiga_Icon_Formats), by Dirk Stöcker, 2002: the layout
- [Wikipedia: NewIcons](https://en.wikipedia.org/wiki/NewIcons)

## Samples

- Some of the icons at <http://aminet.net/pix/icon>
- <http://cd.textfiles.com/zoom2/graphics/icon_related/newiconsv2/icons/>
- [dexvert samples: newIcon](https://sembiance.com/fileFormatSamples/image/newIcon/)

## Original software

- [NewIcons 4.6](https://aminet.net/package/util/wb/NewIcons46), on Aminet

## Related formats

- [Amiga Workbench icon](../a/amiga-workbench-icon.md): the file around it
- [GlowIcons](../g/glowicons.md): the later format of AmigaOS 3.5

## Technical specification

The file is an ordinary icon, often with a small empty picture. Amiga icons can carry lines of text called tool types, and NewIcons uses them for the real picture. One line has a single space, the next has the warning text, and then come lines that begin with `IM1=` for the first picture and `IM2=` for the second.

The first line has, after `IM1=`:

- `B` for a see-through background or `C` for none
- the width and the height, each plus 33 and written as one character, so 93 is the most
- the number of colours, in two characters: (first - 33) × 64 + (second - 33)

Then the palette follows, 8 bits each for red, green and blue. The next lines have the pixels, with as many bits as the number of colours needs. The bytes `20` to `6F` stand for the 7-bit values 0 to 79, and `A1` to `D0` for 80 to 127. The bytes `D1` to `FF` stand for 1 to 47 groups of seven zero bits. The highest bit comes first. Every line is packed by itself and has at most 127 characters: bits left over at its end are thrown away. The palette can take more than one line, and the pixels start with a new line. With a see-through background, colour 0 is the clear one; [deark](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/amigaicon.c) calls this an educated guess.

## Open questions and notes

- The first date is not certain. Wikipedia lists an article about NewIcons in the French magazine AmigaNews of May 1995, so the format is probably from 1995 or before.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/NewIcons), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 21
- <http://www.evillabs.net/index.php/Amiga_Icon_Formats>
- <https://en.wikipedia.org/wiki/NewIcons>
- <https://aminet.net/package/util/wb/NewIcons46>
