---
id: amos-sprite-bank
name: "AMOS Sprite Bank"
also_known_as: ["Object Bank", "Bob Bank"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["abk"]
mime_types: []
platforms: ["Amiga"]
developers: ["François Lionet", "Europress Software"]
first_released: ">=1990"
date_basis: "sourced limit: the year of the first version of the program"
registry_ids:
  just_solve: "AMOS Sprite Bank"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date"]
---

# AMOS Sprite Bank

AMOS Sprite Bank is a raster image file format associated with AMOS. See [AMOS BASIC tokenized file](https://fileformats.archiveteam.org/wiki/AMOS_BASIC_tokenized_file) for more information about AMOS. The format may also be known as Object Bank or Bob Bank.

[AMOS Icon Bank](../a/amos-icon-bank.md) is a very similar format. See also [AMOS Picture Bank](../a/amos-picture-bank.md).

Note that other types of AMOS files also use .abk filename extension.

The pictures are used as moving objects in games written in AMOS BASIC.

## How to recognise it

Files begin with ASCII characters "`AmSp`".

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Before AMOS 1.21 | 1990 | The hot spot uses all 16 bits | [AMOS Professional manual](https://www.ultimateamiga.com/HostedProjects/AMOSFactory/AMOSProManual/14/1431.html) |
| From AMOS 1.21 | not found | The two top bits of the horizontal hot spot say that the picture is turned left to right (bit 15) or upside down (bit 14); the other 14 bits are the number, with a sign | as above |

## What opens it

| Program | What it does |
|---|---|
| [amos-abk](https://pypi.org/project/amos-abk/) (Pillow plugin) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [amosbank](https://github.com/dschwen/amosbank)
- [amostools](https://github.com/kyz/amostools)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Java AMOS Sprite Bank Viewer](http://sourceforge.net/projects/javaamosabk/)
- [deark](https://entropymine.com/deark/)
- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)
- [python amos-abk](https://bitplane.net/dev/python/amos-abk/) - loads sprites, icons and Pac.Pic banks in Pillow

## Documentation

- [AMOS file formats](http://alvyn.sourceforge.net/amos_file_formats.html): the layout of sprite and icon banks, and of the other banks
- [AMOS Sprite and Icon bank formats](https://www.exotica.org.uk/wiki/AMOS_file_formats#AMOS_Sprite_and_Icon_bank_formats)
- [AMOS Pro User Guide](http://www.ultimateamiga.co.uk/HostedProjects/AMOSFactory/AMOSProManual/) → [Memory Bank Structures](http://www.ultimateamiga.co.uk/HostedProjects/AMOSFactory/AMOSProManual/14/1431.html)

### More links

- [AMOS](https://en.wikipedia.org/wiki/AMOS_%28programming_language%29)

## Samples

- Most of the files at <http://cd.textfiles.com/amospd/Sprites/>
- <http://sourceforge.net/projects/javaamosabk/files/abk/> (e.g. Mouse.Abk)
- [teletube_h.abk](http://cd.textfiles.com/zoom2/graphics/misc/procad/brushes/teletube_h.abk)
- [dexvert samples: amosSpriteBank](https://sembiance.com/fileFormatSamples/archive/amosSpriteBank/)

## Original software

None recorded yet.

## Related formats

- [AMOS Icon Bank](../a/amos-icon-bank.md): the same layout with another signature
- [AMOS Picture Bank](../a/amos-picture-bank.md): whole pictures, in a different layout

## Technical specification

Numbers are big-endian. Sprite and icon banks have the same layout.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `AmSp` for sprites, `AmIc` for icons |
| 4 | 2 | number of pictures |
| 6 | | the pictures, one after the other |
| after them | 64 | palette |

A program always has its sprites in bank 1 and its icons in bank 2.

### Picture

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width in words of 16 pixels |
| 2 | 2 | height in pixels |
| 4 | 2 | number of bit planes, 1 to 5, or 6 for half-bright colours |
| 6 | 2 | hot spot, horizontal |
| 8 | 2 | hot spot, vertical |
| 10 | width × height × planes × 2 | the bit planes, each whole, one after the other |

The hot spot is the point of the picture that is put at the given place on the screen.

### Palette

32 colours of 2 bytes, as in the Amiga's own colour registers: 4 bits each for red, green and blue, with the top 4 bits zero. Colour 0 is transparent. With 6 planes, colours 32 to 63 are the first 32 at half brightness.

## Open questions and notes

- The wiki gives 1 to 5 bit planes; the AMOS manual and deark allow 6.

## Sources

- Date: <https://en.wikipedia.org/wiki/AMOS_(programming_language)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/AMOS_Sprite_Bank), CC0
- [AMOS Professional manual: Memory bank structures](https://www.ultimateamiga.com/HostedProjects/AMOSFactory/AMOSProManual/14/1431.html)
- [AMOS file formats](http://alvyn.sourceforge.net/amos_file_formats.html)
- [deark: `modules/abk.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/abk.c)
