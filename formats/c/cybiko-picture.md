---
id: cybiko-picture
name: "Cybiko picture and icon"
also_known_as: ["Cybiko PIC", "Cybiko ICO"]
kinds: ["raster image", "icon or cursor"]
extensions: ["pic", "ico", "spl"]
mime_types: []
platforms: ["Cybiko"]
developers: ["Cybiko"]
first_released: ">=2000"
date_basis: "sourced limit: the year of the device"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "second reader"]
---

# Cybiko picture and icon

Pictures and icons of the Cybiko, a pocket computer with radio. Its screen has 160 × 100 pixels in four greys. One file can hold several pictures of the same size.

## How to recognise it

The first byte is `02`. The third and fourth byte are the width and height.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [cybiko-java-emulator](https://github.com/daberkow/cybiko-java-emulator) (Java, written with the help of AI) | its manager shows the icons of Cybiko programs |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [app-format.md](https://github.com/daberkow/cybiko-java-emulator/blob/58bfbfcd8285dbca50e5dcd1eb1d1e2251d1676e/docs/research/app-format.md), notes on the files inside Cybiko programs, written with the help of AI
- [CybikoIconRenderer.java](https://github.com/daberkow/cybiko-java-emulator/blob/58bfbfcd8285dbca50e5dcd1eb1d1e2251d1676e/manager/src/main/java/com/github/daberkow/cybiko/manager/io/CybikoIconRenderer.java), a reader from the same project
- [logotut.txt](https://github.com/gb-archive/salvage/blob/f6dd606b5970ea24c041ed3f6ac6dfe12cd85af8/www.devrs.com/cybiko/files/logotut.txt), how to make a start picture with CyberLoad

## Samples

None recorded yet.

## Original software

- `2pic.exe`, turns BMP pictures into `.pic` and `.ico`
- `PicView.exe`, shows them
- CyberLoad, a loader program. Its converter also makes `.pic` files

## Related formats

- [Cybiko font](../c/cybiko-font.md): the fonts of the same device

## Technical specification

From the notes and the reader named above, which come from one project. No independent reader was found.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | 2, for a picture |
| 1 | 1 | number of pictures |
| 2 | 1 | width |
| 3 | 1 | height |
| 4 | 1 | left |
| 5 | 1 | top |
| 6 | 1 | width to show |
| 7 | 1 | height to show |
| 8 | | pixels |

A pixel takes 2 bits: 0 is white, 3 is black. The left pixel is in the highest bits. Each row is filled up to whole bytes. Nothing is compressed.

An icon, `root.ico`, usually has 48 × 47 pixels, and a start picture, `root.spl`, has 160 × 100.

**Inside a program:** the pictures are mostly found in `.app` files, which are archives. In them, a file starts with one more byte: 0 when it is stored as it is, 2 when it is compressed.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Cybiko](https://en.wikipedia.org/wiki/Cybiko) (Wikipedia)
- [app-format.md](https://github.com/daberkow/cybiko-java-emulator/blob/58bfbfcd8285dbca50e5dcd1eb1d1e2251d1676e/docs/research/app-format.md)
- [CybikoIconRenderer.java](https://github.com/daberkow/cybiko-java-emulator/blob/58bfbfcd8285dbca50e5dcd1eb1d1e2251d1676e/manager/src/main/java/com/github/daberkow/cybiko/manager/io/CybikoIconRenderer.java)
- [logotut.txt](https://github.com/gb-archive/salvage/blob/f6dd606b5970ea24c041ed3f6ac6dfe12cd85af8/www.devrs.com/cybiko/files/logotut.txt)
