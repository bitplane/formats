---
id: amos-sprite-bank
name: "AMOS Sprite Bank"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["abk"]
mime_types: []
platforms: []
developers: []
first_released: "1990"
date_basis: "sourced"
registry_ids:
  just_solve: "AMOS Sprite Bank"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: draft
needs: ["versions"]
---

# AMOS Sprite Bank

AMOS Sprite Bank is a raster image file format associated with AMOS. See [AMOS BASIC tokenized file](https://fileformats.archiveteam.org/wiki/AMOS_BASIC_tokenized_file) for more information about AMOS. The format may also be known as Object Bank or Bob Bank.

[AMOS Icon Bank](../a/amos-icon-bank.md) is a very similar format. See also [AMOS Picture Bank](../a/amos-picture-bank.md).

Note that other types of AMOS files also use .abk filename extension.

## How to recognise it

Files begin with ASCII characters "`AmSp`".

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow plugin (third party) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [amosbank](https://github.com/dschwen/amosbank)
- [amostools](https://github.com/kyz/amostools)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Java AMOS Sprite Bank Viewer](http://sourceforge.net/projects/javaamosabk/)
- [deark](https://entropymine.com/deark/)
- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)
- [python amos-abk](https://bitplane.net/dev/python/amos-abk/) - loads sprites, icons and Pac.Pic banks in Pillow

## Documentation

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

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### AMOS Sprite/Icon Bank format

A sprite bank and an icon bank share very similar attributes. They define graphic data which can be drawn onscreen. They have this format:

| Field | Length |
|---|---|
| Bank identifier: <samp>AmSp</samp> for sprites (bank 1) or <samp>AmIc</samp> for icons (bank 2) | 4 bytes |
| Count of sprites/icons to follow | 2 bytes |
| Sprites/Icons. Each sprite or icon has this format: * 2 bytes: <var>width</var>, in 16-bit words (multiply by 16 to get width in pixels) * 2 bytes: <var>height</var>, in raster lines (pixels) * 2 bytes: <var>depth</var>, in bitplanes (1 to 5) * 2 bytes: hot-spot X co-ordinate * 2 bytes: hot-spot Y co-ordinate * <var>width</var> * <var>height</var> * <var>depth</var> * 2 bytes: Amiga planar graphic data |  |
| Color palette: 32 16-bit colors in 0x0RGB form, the Amiga COLORx hardware register format | 64 bytes |

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/AMOS_(programming_language)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/AMOS_Sprite_Bank), CC0
