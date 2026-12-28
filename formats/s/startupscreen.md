---
id: startupscreen
name: "StartupScreen"
also_known_as: []
kinds: ["raster"]
extensions: ["scrn"]
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Apple"]
first_released: "<=1986"
date_basis: "sourced limit: a magazine of May 1986 on a program that makes such files"
registry_ids:
  just_solve: "StartupScreen"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date"]
---

# StartupScreen

The picture that an older Macintosh shows while it starts. A file named `StartupScreen` in the System Folder replaces the usual picture.

## How to recognise it

The name `StartupScreen` and its place in the System Folder. The `.scrn` extension is on the wiki, but FileInfo and FILExt do not know it.

## Versions and variants

There are two kinds, says the [manual of GIFConverter](https://archive.org/details/Macintosh_Garden_Manuals_2021_G-I):

- The original kind is a picture of 512 by 342 pixels in black and white, not packed, in the data fork.
- The kind for the Macintosh II and later is a picture in the resource fork: a `PICT` resource with the number 0. It can be in colour.

## What opens it

| Program | What it does |
|---|---|
| GraphicConverter (macOS, closed) | its [list of formats](http://web.archive.org/web/20140527214439/http://www.lemkesoft.de/en/products/graphicconverter/key-features/import-and-export-formats/) of 2014 has StartupScreen for import and export |
| GIFConverter (Classic Mac OS, closed) | reads and writes both kinds, by its manual |
| ScreenMaker (Classic Mac OS) | turns a MacPaint picture into a startup screen and back |
| [BIN2IMG](https://www.vector.co.jp/soft/dos/art/se007627.html) (DOS) | reads and writes the black and white kind, under the ending `.sus` |
| MacPaint 2.0, SuperPaint, NuPaint, PixelPaint | save in this form, says the [Encyclopedia Macintosh](https://archive.org/details/mac_Encyclopedia_Macintosh_1990) |

This comes from the tool's own documentation or format list, or from the books and magazines named. No files have been opened to test it.

## Documentation

- [68kMLA: Modifying Startup Screens](https://68kmla.org/bb/threads/modifying-startup-screens.46375/), a forum thread
- [DaVinci Startup Screen](https://www.applefritter.com/node/11511): how one is installed
- [Manual of GIFConverter](https://archive.org/details/Macintosh_Garden_Manuals_2021_G-I) (file `GIFConverter_Documentation`), by Kevin A. Mitchell, 1998: the two kinds
- [MiC MAC 4](https://archive.org/details/mic-mac-04) (May 1986, in French): how ScreenMaker makes one from a MacPaint picture
- [Apple User, August 1987](https://archive.org/details/AppleUserV7n9Sept1987): only the top left 512 by 342 pixels of a MacPaint picture are used
- [Encyclopedia Macintosh](https://archive.org/details/mac_Encyclopedia_Macintosh_1990) (1990): how to put in a colour picture by hand

## Samples

- [Intel Outside](https://archive.org/details/intel-outside-macintosh-system-startup-screen) (1993), a startup screen; not opened

## Original software

- StUpCr (1986); classic Mac. No copy of the program was found
- PICT to StartupScreen 1.1.1 (April 1995), on disc 2 of [HyperLib, October 1995](https://archive.org/details/hyperlib-1995-october)
- Startup Screen Picker, on the discs of [HyperLib 1994, number 1](https://archive.org/details/hyperlib-1994-no-1)
- [StartupScreen Randomizer](https://archive.org/details/tucows_204239_StartupScreen_Randomizer) (2000)

None of them was opened for this page.

## Related formats

- [Macintosh PICT](../p/pict.md): the picture inside

## Technical specification

The original kind is a bitmap of 512 by 342 pixels in the data fork, without packing. The manual of GIFConverter gives no more than that: it names no header and doesn't say which bit value is black.

The later kind is a [PICT](../p/pict.md) in the resource `PICT` with the number 0.

## Open questions and notes

- the wiki calls it "allegedly a graphic format"

## Sources

- [Instructions for StUpCr](https://discmaster.textfiles.com/view/6950/carousel.iso/mactosh/util/startups.sit/Instructions) on DiscMaster; not checked
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/StartupScreen), CC0
- <https://68kmla.org/bb/threads/modifying-startup-screens.46375/>
- <https://www.applefritter.com/node/11511>
- Date: [MiC MAC 4](https://archive.org/details/mic-mac-04)
- The two kinds: [manual of GIFConverter](https://archive.org/details/Macintosh_Garden_Manuals_2021_G-I)
- [Apple User, August 1987](https://archive.org/details/AppleUserV7n9Sept1987)
- [Encyclopedia Macintosh](https://archive.org/details/mac_Encyclopedia_Macintosh_1990)
- [GraphicConverter's list of formats](http://web.archive.org/web/20140527214439/http://www.lemkesoft.de/en/products/graphicconverter/key-features/import-and-export-formats/)
- [BIN2IMG](https://www.vector.co.jp/soft/dos/art/se007627.html), in Japanese
