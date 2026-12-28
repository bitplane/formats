---
id: ttpod-skin
name: "TTPod skin (TSK)"
also_known_as: ["天天动听 skin"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["tsk"]
mime_types: []
platforms: ["Android"]
developers: ["TTPod"]
first_released: "<=2012"
date_basis: "sourced limit: a blog post on making such skins"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date"]
---

# TTPod skin (TSK)

A skin for TTPod (天天动听), a music player for Android. One file holds the pictures of the player's window and a text in XML that says where each button, picture and line of text goes. The container is simple and isn't packed or encrypted.

## How to recognise it

The file starts with `TPAK`. The player also takes a ZIP archive under the same ending.

## Versions and variants

The number after the mark is 1 in all 24 files that were checked. In the XML text, `LoaderVer` gives the version of the player's skin reader that is needed.

## What opens it

| Program | What it does |
|---|---|
| TTPod | shows the skins |

No other reader was found. 24 skins were taken apart for this page with a short script that follows the layout below, and the layout fits all of them.

## Documentation

- [`TskPackHandle.java`](https://github.com/xlzhen-940218/ttpod/blob/200fcf65c498ad8c3bd57731f1b626115f063a88/app/src/main/java/com/sds/android/ttpod/framework/modules/skin/p130c/p131a/TskPackHandle.java): the player's own reader of the container, in a rebuilt copy of TTPod 7.6.1. Its source was made by decompiling the program.
- [`SkinReader.java`](https://github.com/xlzhen-940218/ttpod/blob/200fcf65c498ad8c3bd57731f1b626115f063a88/app/src/main/java/com/sds/android/ttpod/framework/modules/skin/SkinReader.java): which text the player takes for which screen
- [`SerializableSkin.java`](https://github.com/xlzhen-940218/ttpod/blob/200fcf65c498ad8c3bd57731f1b626115f063a88/app/src/main/java/com/sds/android/ttpod/framework/modules/skin/serialskin/SerializableSkin.java) and the files next to it: the elements of the XML text
- [TrID's list for T](https://mark0.net/soft-trid-deflist-t.html)

## Samples

- [615 skins](https://github.com/xlzhen-940218/ttpod/tree/200fcf65c498ad8c3bd57731f1b626115f063a88/app/src/main/assets/skin) in the same repository

## Original software

- [TTPod 7.6.1, rebuilt](https://github.com/xlzhen-940218/ttpod/tree/200fcf65c498ad8c3bd57731f1b626115f063a88): source code that by its README can be compiled for today's Android. It wasn't built for this page.
- [Android: TTPod Skin Maker](https://blakbin.blogspot.com/2012/11/android-ttpod-skin-maker.html), a blog post of 2012 on making skins
- [TTPod 1.2.5](https://archive.org/details/ttpod-1.2.5) and [TTPod 9.0.4](https://archive.org/details/ttpod-9-0-4) for Android

None of them was opened for this page.

## Related formats

- [PNG](../p/png.md) and [JPEG](../j/jpeg.md): the pictures inside
- [RivaTuner skin](../r/rivatuner-skin-usf.md): another skin with pictures and a text in one file

## Technical specification

Numbers have 4 bytes, the low byte first. Offsets are counted from the start of the file.

| Offset | Meaning |
|---|---|
| 0 | `TPAK` |
| 4 | 1 |
| 8 | 0 |
| 12 | 0 |
| 16 | distance from offset 20 to the table, called t here |
| 20 | length of the title, without the zero bytes after it |
| 24 | title of the skin in UTF-8 |

**Table,** at offset 20 + t:

| Size | Meaning |
|---|---|
| 4 | length of the following pairs in bytes |
| 8 each | place of a name, place of the data |

There is one pair more than there are files. The last pair gives the end of the names and the end of the data, which is the end of the file. So the length of each file is the difference to the next pair.

**Names** follow the table. Each has its length (4 bytes) and the text, such as `/skin.xml` or `/play.png`. The player doesn't tell capitals from small letters here. Zero bytes can fill up the space to the next name; many files have them so that each name starts at a multiple of 4.

**Data** begin 4 bytes after the end of the names, in the same order, one file after another, unchanged.

**Text.** The player looks for these names in this order and takes the first one it finds:

1. `/skin` with width and height of the screen, such as `/skin480x800.xml`
2. `/skin` with the density of the screen in dots per inch
3. `/skin` with the name of the density
4. `/`, the name of the density, `/skin.xml`
5. `/skin.xml`

The outer element is `Theme`, with `Name`, `Author`, `Ver`, `EMail`, `WebPage`, `Background`, `Preview` and `LoaderVer`. In it are `Bitmap`, `Font` and `View`, and a view holds one or more `Panel`. The reader also knows `Event` and `Motion`. A panel holds `Button`, `Region`, `Text`, `Icon`, `Slide`, `Animation`, `LyricShow`, `Analyzer`, `Image` and `ComponentGroup`. Positions can be given in dots, in `dp` or in percent. Pictures are named with their path in the container, as in `NormalIcon="/play.png"`.

## Open questions and notes

- What the three numbers after the mark mean isn't known. The player reads them and doesn't use them.
- Many skins also hold `/theme.xml` or `/scene.xml`. What these add wasn't looked at.
- The player reads only the first 16,784 bytes for the table and the names, so both must fit in there.

## Sources

- Date: <https://blakbin.blogspot.com/2012/11/android-ttpod-skin-maker.html>
- [`TskPackHandle.java`](https://github.com/xlzhen-940218/ttpod/blob/200fcf65c498ad8c3bd57731f1b626115f063a88/app/src/main/java/com/sds/android/ttpod/framework/modules/skin/p130c/p131a/TskPackHandle.java), [`PackHandleProxy.java`](https://github.com/xlzhen-940218/ttpod/blob/200fcf65c498ad8c3bd57731f1b626115f063a88/app/src/main/java/com/sds/android/ttpod/framework/modules/skin/p130c/p131a/PackHandleProxy.java), [`SkinReader.java`](https://github.com/xlzhen-940218/ttpod/blob/200fcf65c498ad8c3bd57731f1b626115f063a88/app/src/main/java/com/sds/android/ttpod/framework/modules/skin/SkinReader.java), [`SSkinInfo.java`](https://github.com/xlzhen-940218/ttpod/blob/200fcf65c498ad8c3bd57731f1b626115f063a88/app/src/main/java/com/sds/android/ttpod/framework/modules/skin/serialskin/SSkinInfo.java) and [`SerializableSkin.java`](https://github.com/xlzhen-940218/ttpod/blob/200fcf65c498ad8c3bd57731f1b626115f063a88/app/src/main/java/com/sds/android/ttpod/framework/modules/skin/serialskin/SerializableSkin.java)
- [README of the rebuilt player](https://github.com/xlzhen-940218/ttpod/blob/200fcf65c498ad8c3bd57731f1b626115f063a88/README.md)
- [TrID's list for T](https://mark0.net/soft-trid-deflist-t.html)
