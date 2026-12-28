---
id: blp
name: "BLP"
also_known_as: ["Blizzard Picture"]
kinds: ["texture"]
extensions: ["blp"]
mime_types: []
platforms: ["Windows"]
developers: ["Blizzard Entertainment"]
first_released: "2002"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: "BLP"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["blizzardPicture"]
opened_by: "library"
status: researched
needs: []
---

# BLP

BLP is a texture format associated with Blizzard Entertainment, and video games such as World of Warcraft.

## How to recognise it

The file starts with `BLP0`, `BLP1` or `BLP2`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| BLP0 | 2002 | The beta version of Warcraft III; the smaller sizes are in separate files | [wowdev.wiki](https://wowdev.wiki/BLP) |
| BLP1 | not found | Warcraft III; JPEG or 256 colours | as above |
| BLP2 | not found | World of Warcraft; adds the DXT packings, and later plain pixels | as above |

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads and writes; reads all BLP2 files of World of Warcraft, but not all BLP1 files, says its source |
| vibe2png (AI-written decoder in dexvert) | decodes the picture |
| XnView (closed) | named in its format list, depth unknown |
| [BLPNG Converter](https://www.wowinterface.com/downloads/info22128-BLPNGConverter.html) | an old converter, used by dexvert |
| Paint.NET, UniConvertor | used by dexvert to convert it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [wowdev.wiki: BLP](https://wowdev.wiki/BLP), a description by players
- [Pillow: `BlpImagePlugin.py`](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/BlpImagePlugin.py)

### More links

- [WoW Wiki: BLP file](http://wowwiki.wikia.com/wiki/BLP_file) (the site refuses automated readers; not checked)
- [Wowpedia: BLP files](https://wow.gamepedia.com/BLP_files) (the site refuses automated readers; not checked)

## Samples

- [dexvert samples: blizzardPicture](https://sembiance.com/fileFormatSamples/image/blizzardPicture/)

## Original software

- [Warcraft III beta, version 3684](https://archive.org/details/2002-wiii-beta-3684-2231): February 2002, an installer
- [Warcraft III beta, USA](https://archive.org/details/greyfalken-redump-warcraft-iii-reign-of-chaos-usa-beta): January 2002, disc image
- [Warcraft III: Reign of Chaos, demo](https://archive.org/details/WarcraftIiiReignOfChaosDemo): 2002
- [World of Warcraft, trial, USA](https://archive.org/details/WorldOfWarCraftTrialEditionUSADemo): files of June 2006, disc image

The pictures are not visible in the file lists.

None of them was opened for this page.

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md): another container for DXT textures
- [JPEG](../j/jpeg.md): one of the packings

## Technical specification

From wowdev.wiki, for BLP2. Numbers are little-endian. The header has 148 bytes.

| Offset | Size | Content |
|---|---|---|
| 0 | 4 | `BLP2` |
| 4 | 4 | 1 |
| 8 | 1 | packing: 0 JPEG, 1 palette, 2 DXT, 3 plain |
| 9 | 1 | bits of transparency: 0, 1, 4 or 8 |
| 10 | 1 | kind of DXT: 0 DXT1, 1 DXT3, 7 DXT5 |
| 11 | 1 | not 0 if smaller sizes are included |
| 12 | 8 | width and height |
| 20 | 64 | places of up to 16 sizes of the picture |
| 84 | 64 | their lengths |

Then come 1,024 bytes with the palette (blue, green, red and one more byte for each colour), or with the shared start of the JPEG data.

In BLP1, as Pillow reads it, the packing is at 4 (0 JPEG, 1 palette), the bits of transparency at 8, width and height at 12 and 16, a kind at 20 (4 or 5) and another number at 24, all of 4 bytes. The 16 places are at 28, the 16 lengths at 92, and the palette at 156. For JPEG, the length of the shared start (4 bytes) is at 156, and then the shared start. Put it in front of the data of a size to get a JPEG picture, whose colours are in the order blue, green, red.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Warcraft_III:_Reign_of_Chaos>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BLP), CC0
- [dexvert: `src/format/image/blizzardPicture.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/blizzardPicture.js)
- [wowdev.wiki: BLP](https://wowdev.wiki/BLP)
- [Pillow: `BlpImagePlugin.py`](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/BlpImagePlugin.py)
