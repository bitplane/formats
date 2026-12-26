---
id: rockbox-theme
name: "Rockbox theme"
also_known_as: ["Rockbox WPS", "While Playing Screen", "Rockbox skin"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["zip", "wps", "sbs", "fms", "cfg"]
mime_types: []
platforms: ["Rockbox"]
developers: ["The Rockbox team"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Rockbox theme

The look of Rockbox, an open system for portable music players. Text files full of short tags tell where the title, the cover and the bars go, and BMP pictures give the background and the icons. Themes are handed round as ZIP archives.

## How to recognise it

A ZIP archive with a folder `.rockbox`, in it `themes` with a `.cfg` file and `wps` with a `.wps` file.

## Versions and variants

One file for each screen:

| Extension | Screen |
|---|---|
| `wps`, `rwps` | while playing, on the player and on its remote control |
| `sbs`, `rsbs` | menus and status bar |
| `fms`, `rfms` | radio |
| `wrs`, `rwrs` | recording |

## What opens it

| Program | What it does |
|---|---|
| [Rockbox](https://github.com/Rockbox/rockbox/blob/cd7a6c107f9ac299ab00a0c2c9d07ebeb60c9b57/apps/gui/skin_engine/skin_parser.c) | reads and shows the themes |
| [Theme Editor](https://github.com/Rockbox/rockbox/blob/cd7a6c107f9ac299ab00a0c2c9d07ebeb60c9b57/utils/themeeditor/gui/projectexporter.cpp), part of the Rockbox source | shows, checks and packs them on a computer |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Rockbox, [Custom WPS](https://www.rockbox.org/wiki/CustomWPS)
- Rockbox manual, [Theme Tags](https://github.com/Rockbox/rockbox/blob/cd7a6c107f9ac299ab00a0c2c9d07ebeb60c9b57/manual/appendix/wps_tags.tex) and [Configuring the Theme](https://github.com/Rockbox/rockbox/blob/cd7a6c107f9ac299ab00a0c2c9d07ebeb60c9b57/manual/advanced_topics/main.tex)

## Samples

- [The theme that comes with Rockbox](https://github.com/Rockbox/rockbox/tree/cd7a6c107f9ac299ab00a0c2c9d07ebeb60c9b57/wps)

## Original software

- Rockbox

## Related formats

- [BMP](../b/bmp.md)

## Technical specification

**Files.** All files of a theme have the same name.

| Place | Contents |
|---|---|
| `/.rockbox/themes/name.cfg` | settings: which of the other files to use, colours, font, background |
| `/.rockbox/wps/name.wps` and so on | layout of a screen |
| `/.rockbox/wps/name/` | the pictures |
| `/.rockbox/backdrops/`, `/.rockbox/fonts/` | background for the menus, fonts |

**Layout file.** Text in UTF-8. A line that starts with `#` is a remark. `%` starts a tag, everything else is shown as it is.

| Tag | Meaning |
|---|---|
| `%X(file.bmp)` | background, exactly as large as the screen |
| `%x(n,file.bmp,x,y)` | show a picture |
| `%xl(n,file.bmp,x,y,count)` | load a picture under the name `n`; with a count it is a strip of that many pictures of the same height, one below the other |
| `%xd(na)` | show it; the second letter picks the picture of the strip, `a` the top one, `A` number 27 |
| `%x9(n)` | stretch a picture over the area; its four corners keep their size |
| `%V(x,y,width,height,font)` | start of an area with its own colours |
| `%pb(x,y,width,height,file.bmp)` | bar for the place in the song |
| `%Cl(x,y,width,height)` | place of the cover |
| `%?tag<a\|b\|c>` | choose by the value of a tag |

**Pictures.** BMP files, made for one size of screen and its number of colours. Pure magenta (255, 0, 255) is transparent. A BMP with a transparency channel also works. In a BMP with one bit for each pixel black takes the text colour and white the background colour.

## Open questions and notes

- The Custom WPS page calls the manual the better source where the two differ.
- The manual says that names of pictures count from the folder `/.rockbox/`. The source of Rockbox looks in the folder that has the name of the layout file.
- What a player with few colours does with a colour picture was not looked up.

## Sources

- Date: no source
- [Rockbox, CustomWPS](https://www.rockbox.org/wiki/CustomWPS)
- [Rockbox manual, wps_tags.tex](https://github.com/Rockbox/rockbox/blob/cd7a6c107f9ac299ab00a0c2c9d07ebeb60c9b57/manual/appendix/wps_tags.tex)
- [Rockbox manual, advanced_topics](https://github.com/Rockbox/rockbox/blob/cd7a6c107f9ac299ab00a0c2c9d07ebeb60c9b57/manual/advanced_topics/main.tex)
- [Rockbox, skin_parser.c](https://github.com/Rockbox/rockbox/blob/cd7a6c107f9ac299ab00a0c2c9d07ebeb60c9b57/apps/gui/skin_engine/skin_parser.c)
- [Rockbox, bmp.c](https://github.com/Rockbox/rockbox/blob/cd7a6c107f9ac299ab00a0c2c9d07ebeb60c9b57/apps/recorder/bmp.c)
- [Rockbox Theme Editor, projectexporter.cpp](https://github.com/Rockbox/rockbox/blob/cd7a6c107f9ac299ab00a0c2c9d07ebeb60c9b57/utils/themeeditor/gui/projectexporter.cpp)
- [Rockbox, a layout of the theme cabbiev2](https://github.com/Rockbox/rockbox/blob/cd7a6c107f9ac299ab00a0c2c9d07ebeb60c9b57/wps/cabbiev2.320x240x16.mrobe500.wps)
