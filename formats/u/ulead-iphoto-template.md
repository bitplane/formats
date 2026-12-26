---
id: ulead-iphoto-template
name: "Ulead iPhoto Plus template"
also_known_as: ["TPL"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["tpl"]
mime_types: []
platforms: ["Windows"]
developers: ["Ulead Systems"]
first_released: "<=1997"
date_basis: "sourced limit: files on the disc of iPhoto Plus 4"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["reverse engineering"]
---

# Ulead iPhoto Plus template

Templates of Ulead iPhoto Plus 4, a photo program for homes. A template is a card, a letterhead or a calendar page made of a background picture and loose objects on top of it. All pictures in it are stored in one simple way, which was worked out for this page.

## How to recognise it

The file is an OLE compound file (D0 CF 11 E0 A1 B1 1A E1). In its root stand the streams `TplHeader`, `TplMainImage` and `TplPreviewImage`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Ulead iPhoto Plus 4 (Windows, closed) | the program itself |

No other reader was found. With the layout below, all 258 pictures and masks in 15 templates could be unpacked.

## Documentation

No description was found. The layout below comes from the files themselves.

- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/t/tpl-ulead.trid.xml), from 342 files

## Samples

- [Disc of iPhoto Plus 4](https://archive.org/details/iPhoto-Plus-4): 294 templates in five languages, in folders such as `IPP4.ENG/TEMPLATE/BUSINESS`

## Original software

- [iPhoto Plus 4](https://archive.org/details/iPhoto-Plus-4) at the Internet Archive

The templates were opened for this page. The program was not run. WinWorld has an older program, [iPhoto 3.0](https://winworldpc.com/product/ulead-iphoto) of 1991, that came with scanners. Whether it had templates isn't known.

## Related formats

- [Ulead pattern](../u/ulead-pattern.md): another file of the maker's programs
- [Nintendo Wii TPL](../n/nintendo-wii-tpl.md), [Macromedia Action! presentation](../m/macromedia-action.md), [Timeworks Publisher and Publish-It document](../t/timeworks-publisher-dtp.md): other files with the ending `.tpl`

## Technical specification

Tested on 15 templates of the English folder, with 114 objects. All numbers are 32 bits long with the low byte first.

The streams and folders of the compound file:

| Name | What it holds |
|---|---|
| `TplHeader` | 656 bytes: this size, `TPL` and a zero, 301, a number that changes, then width and height of the page in dots, then 1,200,000 twice |
| `TplMainImage` | the background |
| `TplPreviewImage` | a small picture of the whole page |
| `TplObjectList` | the number of objects, twice, and then their names |
| `OS-0`, `OS-1` and so on | one folder for each object |

In each folder of an object:

| Name | What it holds |
|---|---|
| `ObjectData` | 1,316 bytes: this size, a name such as `Obj-92`, and fields that aren't known |
| `ObjectImage` | the picture of the object |
| `ObjectMask0` | its transparency |
| `TextStream` | only for a text object: 64 of the 114 had one |

A picture (`TplMainImage`, `TplPreviewImage`, `ObjectImage`) starts with five numbers:

| Offset | What it is |
|---|---|
| 0 | bytes in a row, 3 x width |
| 4 | height |
| 8 | bytes in a full band after unpacking |
| 12 | bytes that aren't used in the last band |
| 16 | number of bands |

The bands follow. Each has its packed size and then the packed bytes. In them stands a control byte, and then:

- with its top bit set: one pixel, which is repeated (control byte without the top bit) + 1 times
- otherwise: (control byte) + 1 pixels

A pixel is 3 bytes: red, green, blue.

A mask starts with the place on the page (x and y, which can be negative), the width and the height. Then it goes on like a picture, but with 1 byte in a pixel.

To draw the page, draw the background and then the objects from the last folder down to `OS-0`, each through its mask. That gives the stored preview, apart from small differences that come from making it smaller.

1,200,000 may be 120 dots to the inch times 10,000. That is a guess.

## Open questions and notes

- What the text objects hold besides their picture (`TextStream`)
- The fields of `ObjectData` and the rest of `TplHeader`

## Sources

- Date: the templates on the [disc of iPhoto Plus 4](https://archive.org/details/iPhoto-Plus-4) are dated 27 February 1997
- The layout: 15 templates of the same disc
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/t/tpl-ulead.trid.xml)
