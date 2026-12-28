---
id: pocket-tunes-skin
name: "Pocket Tunes skin"
also_known_as: ["PocketSkin"]
kinds: ["document, catalogue or container"]
extensions: ["pdb", "xml"]
mime_types: []
platforms: ["Palm OS"]
developers: ["NormSoft"]
first_released: "<=2003"
date_basis: "sourced limit: the program's history names skins as new in version 2.1, 12 November 2003"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["specification"]
---

# Pocket Tunes skin

The look of Pocket Tunes, a music player for Palm OS handhelds. The designer writes an XML file and draws BMP pictures. A program of the makers turns them into one Palm database.

## How to recognise it

Two forms have to be told apart:

- the source: an XML file whose outer element is `<PocketTunesSkin>`, with BMP pictures beside it
- the finished skin: a `.pdb` file, the general database file of Palm OS. The manual gives no mark by which a skin can be known among other `.pdb` files.

## Versions and variants

| `Version` | What it adds |
|---|---|
| 2 | the kind described in the manual, for Pocket Tunes 2.1 and later |
| 3 | moving about with the five-way button, from Pocket Tunes 3.1 |
| 4 | album pictures |

Skins for Pocket Tunes 2.0 and earlier had a fixed set of controls. The manual doesn't describe them.

## What opens it

| Program | What it does |
|---|---|
| Pocket Tunes | shows the skin (the `.pdb` file) |
| PTSC, the makers' skin compiler | reads the XML file and its pictures, writes the `.pdb` file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

The makers' [Skin Design Reference Manual](https://new.palmdb.net/content/files/media-music/pocket-tunes/Skin_Design_Reference_Manual.pdf) describes the source of a skin in full. It says nothing about the inside of the compiled file.

## Samples

- [Pocket Tunes of June 2004](https://archive.org/details/tucows_293721_Pocket_Tunes), inside `pTunes.zip`: the skins `HiFiSkin.pdb` and `HiFiLowRes.pdb`. They were not opened

The manual says that an example of the XML file comes with PTSC.

## Original software

- [Pocket Tunes](https://archive.org/details/tucows_293721_Pocket_Tunes) (June 2004) for Palm OS

PTSC, the program that makes the skins, was not found. The addresses in the manual were not tried.

## Related formats

- [BMP](../b/bmp.md) for the pictures.
- [MPlayer skin](../m/mplayer-skin.md) and [Rockbox theme](../r/rockbox-theme.md) are skins of other players.

## Technical specification

**The head of the XML file**

| Element | Content |
|---|---|
| `Version` | 2, 3 or 4 |
| `Name` | fewer than 32 characters, 7-bit only |
| `ColorDepth` | 8 or 16 |
| `Colormap` | name of a palette file, for 8-bit skins |
| `Density` | `High` or `Low` |
| `Resolution` | `X` and `Y` in pixels, for example 320 × 320 |
| `CustomFont1`, `CustomFont2` | the fonts first chosen for the two that the user can change |

**Palette**

- A binary file of 24-bit colours, at most 256. The manual calls it an ACT file.
- Its colours go to the end of the system's palette: a palette of 16 colours leaves the first 240 as they were.
- Without a palette, an 8-bit skin uses that of the system.

**Pictures**

- BMP files, 24 bits per pixel, not compressed. The compiler turns them into 16 or 8 bits.
- Each `Bitmap` has a number, from 0 without gaps, and the name of its file.
- `Transparent` names the colour that is not drawn, as R, G and B or as an index.
- In 8-bit skins of high density the pictures should have an even width. The manual explains that many devices crash on odd ones, which the player gets round, so that such pictures may stand a little out of place.

**Fonts**

- `Bitmap` fonts give one picture for each character, by its number. All must have the same height. A character without a picture uses that of the lowest character code.
- `Resource` fonts hold the bare data of a Palm font resource, `NFNT` or `nfnt`.

**Controls**

They are drawn in the order of their numbers. The player looks at each of them 4 times a second and draws those that have changed.

| Kind | What it shows |
|---|---|
| `Background` | a picture of the size of the screen. The first whose condition is true |
| `Button` | pictures for `Clicked` and `Unclicked`, each with a condition |
| `Slider` | one picture for the handle, moved inside a rectangle |
| `TextArea` | a text or number, standing still or scrolling |
| `ProgressBar` | part of one picture: the left part when horizontal, the bottom part when vertical |
| `AlbumArt` | the picture of the song, fitted into the rectangle without changing its shape |
| `Computation` | nothing. It sets values |

Places are given by `Bounds` with `X`, `Y`, `Width` and `Height`.

## Open questions and notes

- The manual speaks of six kinds of control and describes seven.
- How the pictures lie in the `.pdb` file is not known here.
- The manual doesn't name the maker of Pocket Tunes.
- Still to find: layout of the compiled file

## Sources

- The date: [history of Pocket Tunes](https://archive.org/download/tucows_293721_Pocket_Tunes/pTunes.zip/history.txt)
- [Pocket Tunes Skin Design Reference Manual](https://new.palmdb.net/content/files/media-music/pocket-tunes/Skin_Design_Reference_Manual.pdf)
- Developer: [Pocket Tunes, copy of January 2006](https://web.archive.org/web/20060101024740/http://www.pocket-tunes.com:80/), copyright line
