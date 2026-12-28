---
id: internet-download-manager-toolbar
name: "Internet Download Manager toolbar skin"
also_known_as: ["IDM toolbar", "TBI"]
kinds: ["raster"]
extensions: ["tbi", "bmp"]
mime_types: []
platforms: ["Windows"]
developers: ["Tonec"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "specification"]
---

# Internet Download Manager toolbar skin

Buttons for the toolbar of Internet Download Manager. A short text file names six BMP pictures, each with a row of twelve buttons.

## How to recognise it

A text file with the ending `.tbi` in the folder `Toolbar` of the program. It holds lines such as `v=2` and `large=3d_large.bmp`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Internet Download Manager | shows the toolbar in its list of toolbars |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

The makers' [instructions for toolbars](https://www.internetdownloadmanager.com/support/make_toolbar.html) describe the pictures and the text file.

## Samples

[mkcs121/IDM_Toolbar_Win10_11](https://github.com/mkcs121/IDM_Toolbar_Win10_11/blob/414d06da260e830b53e8bac04217b0c79aef4ade/README.md) holds two skins as ZIP archives.

## Original software

Internet Download Manager, a paid program for Windows.

## Related formats

None known.

## Technical specification

**Text file**

Each line is a key, `=` and a value:

| Key | Meaning |
|---|---|
| `v` | version. The example has 2 |
| `name` | name of the skin |
| `large`, `largeHot`, `largeDisabled` | pictures of the large buttons: normal, under the mouse, not usable |
| `small`, `smallHot`, `smallDisabled` | the same for the small buttons |

**Pictures**

BMP files with 24 bits per pixel. The three pictures of a size are equally large.

The buttons follow each other without a space between them: add address, resume, stop, stop all, delete, delete completed, options, scheduler, start queue, stop queue, grabber, tell a friend. The program divides the picture by the number of buttons.

The colour 192, 192, 192 is transparent.

## Open questions and notes

A [newer skin by a user](https://github.com/Plus98ir/IDM-Theme/blob/592f0fb83cf4a3576ba8ef7068c13d055850b5c0/README.md) has pictures of a third size for sharp screens, and buttons of 56 × 42, 32 × 32 and 84 × 63 pixels. The makers' instructions don't name that size.

- Still to find: keys for high-resolution pictures

## Sources

- Date: no source
- [Toolbar creation instructions](https://www.internetdownloadmanager.com/support/make_toolbar.html)
- [README of IDM-Theme](https://github.com/Plus98ir/IDM-Theme/blob/592f0fb83cf4a3576ba8ef7068c13d055850b5c0/README.md)
- Maker: the copyright line of the instructions, and [Wikipedia: Internet Download Manager](https://en.wikipedia.org/wiki/Internet_Download_Manager)
