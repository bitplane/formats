---
id: mplayer-skin
name: "MPlayer skin"
also_known_as: []
kinds: ["raster", "document, catalogue or container"]
extensions: ["fnt", "png"]
mime_types: []
platforms: ["Linux", "Windows", "Unix"]
developers: ["MPlayer project"]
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
needs: ["samples", "date"]
---

# MPlayer skin

A skin for the graphical interface of the video player MPlayer. It is a folder with PNG pictures, a text file named `skin` that places them, and pictures with letters for its own fonts.

## How to recognise it

The folder holds a text file whose whole name is `skin`, without an ending. It has a line `section = movieplayer` and lines such as `window = main`. Font files end in `.fnt` and are text as well.

## Versions and variants

Older skins use the names `potmeter` for `hpotmeter` and `sub` for the window `video`. The player still reads them.

## What opens it

| Program | What it does |
|---|---|
| MPlayer with its graphical interface (gmplayer) | uses the skins |
| Any PNG reader | opens the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- MPlayer's manual: [overview](https://mplayerhq.hu/DOCS/HTML/en/skin-overview.html), [the file skin](https://mplayerhq.hu/DOCS/HTML/en/skin-file.html), [fonts](https://mplayerhq.hu/DOCS/HTML/en/skin-fonts.html), [messages](https://mplayerhq.hu/DOCS/HTML/en/skin-gui.html).
- The player's own reader: [skin.c](https://github.com/sherpya/MPlayer/blob/68d7febbe368a4db1221abc405258718c1d5c045/gui/skin/skin.c), [font.c](https://github.com/sherpya/MPlayer/blob/68d7febbe368a4db1221abc405258718c1d5c045/gui/skin/font.c) and [bitmap.c](https://github.com/sherpya/MPlayer/blob/68d7febbe368a4db1221abc405258718c1d5c045/gui/util/bitmap.c).

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

**Pictures**

PNG files with 24 or 32 bits for each pixel, or 8 bits with a palette. A name is tried as it stands, then with `.png` and with `.PNG`. In the main window and the bar over the video, the colour FF00FF (red and blue full, no green) is see-through. The manual says that the width of the main picture must be divisible by 8.

**The file `skin`**

Each line is `name = values`, and the values are separated by commas. A semicolon starts a comment anywhere in a line, a `#` only at its start.

```
section = movieplayer
  window = main
    base = main, -1, -1
    button = play, 10, 20, 24, 24, evPlay
  end
end
```

The windows are `main`, `video`, `playbar` and `menu`.

| Line | Values |
|---|---|
| `base` | picture, place X, place Y; for `video` also width and height |
| `background` | red, green, blue; only for `video` |
| `decoration` | `enable` or `disable`: whether the system draws a frame; only for `main` |
| `button` | picture, X, Y, width, height, message |
| `hpotmeter`, `vpotmeter` | a slider: picture of the handle, its width and height, picture of the phases, their number, starting value, X, Y, width, height, message |
| `rpotmeter` | a round knob: as before, with two points (for 0% and 100%) before the starting value |
| `pimage` | picture that follows a value: phases, number, starting value, X, Y, width, height, message |
| `font` | name of a font file, without `.fnt` |
| `slabel` | fixed text: X, Y, font, text in quotes |
| `dlabel` | changing text: X, Y, length, alignment (0 left, 1 centre, 2 right), font, text in quotes |
| `selected` | picture of the chosen line; only for `menu` |
| `menu` | X, Y, width, height, message; only for `menu` |

For the place of the windows `main` and `video`, 0 is left or top, -1 the centre, and -2 right or bottom.

A button picture holds three states below each other: pressed, released, disabled. The phases of a slider lie below each other as well. For `vpotmeter` they lie side by side.

**Fonts**

A `.fnt` file has a line `image = …` with the name of the picture, and one line for each letter: `"A" = X, Y, width, height`. The place is counted from the upper left corner. The text is UTF-8. A skin can have up to 25 fonts.

## Open questions and notes

- The player turns every picture into 32 bits for each pixel, and refuses PNG files of more than 50 MB.
- MPlayer has a small built-in skin for the case that none is found.

## Sources

- Date: no source
- [MPlayer manual: skin overview](https://mplayerhq.hu/DOCS/HTML/en/skin-overview.html)
- [MPlayer manual: the skin file](https://mplayerhq.hu/DOCS/HTML/en/skin-file.html)
- [MPlayer manual: fonts](https://mplayerhq.hu/DOCS/HTML/en/skin-fonts.html)
- [MPlayer manual: messages of the interface](https://mplayerhq.hu/DOCS/HTML/en/skin-gui.html)
- [skin.c](https://github.com/sherpya/MPlayer/blob/68d7febbe368a4db1221abc405258718c1d5c045/gui/skin/skin.c)
- [font.c](https://github.com/sherpya/MPlayer/blob/68d7febbe368a4db1221abc405258718c1d5c045/gui/skin/font.c)
- [bitmap.c](https://github.com/sherpya/MPlayer/blob/68d7febbe368a4db1221abc405258718c1d5c045/gui/util/bitmap.c)
