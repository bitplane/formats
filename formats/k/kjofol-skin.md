---
id: kjofol-skin
name: "K-Jöfol skin"
also_known_as: ["KJ skin"]
kinds: ["document, catalogue or container", "raster"]
extensions: ["kjofol", "rc", "dck", "wsh", "zip"]
mime_types: []
platforms: ["Windows", "Linux"]
developers: []
first_released: "<=2001"
date_basis: "sourced limit: the [list of changes](https://github.com/iegor/kdemultimedia/blob/722cbafcffe1b58a712c6534119d1016060413cc/noatun/modules/kjofol-skin/ChangeLog) of the loader for Noatun begins in 2001"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["documentation", "date", "samples"]
---

# K-Jöfol skin

K-Jöfol was a music player for Windows whose window could have any shape. A skin is an archive with pictures and a text file that says where each button is. Other players learned to use these skins, among them Noatun of KDE.

## How to recognise it

There is no mark. Look for a text file with the ending `.rc` that has a line starting with `BackgroundImage`.

## Versions and variants

- The **archive** is a zip file, also with the ending `.kjofol`. Noatun also takes tar files.
- `.rc` is the layout of the usual window.
- `.dck` is a second layout for a small window that sticks to another program.
- `.wsh` is a third one for a window rolled up into a bar.

## What opens it

| Program | What it does |
|---|---|
| [Noatun, loader for K-Jöfol skins](https://github.com/iegor/kdemultimedia/blob/722cbafcffe1b58a712c6534119d1016060413cc/noatun/modules/kjofol-skin) (C++, from KDE 3) | shows the skin |
| [skinamp](https://github.com/RaresBaa/skinamp/blob/3f965a60ce2ad47e93e98a5aad3b48730c1169cd/src/renderer/skins/import/kjofol.ts) (TypeScript) | turns the skin into its own form |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Source of the loader of Noatun](https://github.com/iegor/kdemultimedia/blob/722cbafcffe1b58a712c6534119d1016060413cc/noatun/modules/kjofol-skin/kjloader.cpp), with [the reader of the text file](https://github.com/iegor/kdemultimedia/blob/722cbafcffe1b58a712c6534119d1016060413cc/noatun/modules/kjofol-skin/parser.cpp), [buttons](https://github.com/iegor/kdemultimedia/blob/722cbafcffe1b58a712c6534119d1016060413cc/noatun/modules/kjofol-skin/kjbutton.cpp), [seek bar](https://github.com/iegor/kdemultimedia/blob/722cbafcffe1b58a712c6534119d1016060413cc/noatun/modules/kjofol-skin/kjseeker.cpp), [sliders](https://github.com/iegor/kdemultimedia/blob/722cbafcffe1b58a712c6534119d1016060413cc/noatun/modules/kjofol-skin/kjsliders.cpp) and [fonts](https://github.com/iegor/kdemultimedia/blob/722cbafcffe1b58a712c6534119d1016060413cc/noatun/modules/kjofol-skin/kjfont.cpp)
- [Source of the converter of skinamp](https://github.com/RaresBaa/skinamp/blob/3f965a60ce2ad47e93e98a5aad3b48730c1169cd/src/renderer/skins/import/kjofol.ts), with [the reader of the text file](https://github.com/RaresBaa/skinamp/blob/3f965a60ce2ad47e93e98a5aad3b48730c1169cd/src/renderer/skins/import/kjofolRc.ts)

## Samples

- The skin that came with Noatun is in the folder [skins/kjofol](https://github.com/iegor/kdemultimedia/blob/722cbafcffe1b58a712c6534119d1016060413cc/noatun/modules/kjofol-skin/skins/kjofol) of the same source.

## Original software

K-Jöfol for Windows. No page of its makers was opened.

## Related formats

- [BMP](../b/bmp.md), the form of the pictures

## Technical specification

**Text file.** Each line has a key and its values, with blanks between them. A line that starts with `#` is a remark. Capital and small letters are the same. If a key is there twice, the later one counts. Only the `About` lines are all kept.

**Pictures.** All places are pixels from the top left of `BackgroundImage`. Where that picture is pure magenta (255, 0, 255), the window has a hole.

| Key | Values |
|---|---|
| `BackgroundImage` | picture of the whole window |
| `BackgroundImagePressed1`, `…2` and so on | the same window with buttons pressed |
| `PlayButton`, `StopButton`, `CloseButton` and others | x1, y1, x2, y2, text, then `BMP1`, `BMP2` … or `DARKEN` |
| `SeekRegion` | x1, y1, x2, y2 |
| `SeekImage` | picture with the shape of the seek bar |
| `VolumeControlType` | `BAR` or `BMP` |
| `VolumeControlButton` | x1, y1, x2, y2 |
| `VolumeControlImage` | picture with the slider |
| `VolumeControlImageXSize`, `VolumeControlImageNb` | width of one frame, number of frames |
| `VolumeControlImagePosition` | picture with the level for each place |
| `EqualizerWindow` | x1, y1, x2, y2, text, number of bands, distance of two bands |
| `EqualizerBmp` | width of a frame, number of frames, picture |
| `FilenameWindow`, `MP3TimeWindow`, `MP3KbpsWindow`, `MP3KhzWindow` | x1, y1, x2, y2 for the texts |
| `AnalyzerWindow`, `AnalyzerColor` | x1, y1, x2, y2, and red, green, blue |
| `FontImage`, `TimeFontImage`, `VolumeFontImage` | picture with the letters |
| `DockModeRCFile`, `WinshadeModeRCFile` | names of the `.dck` and `.wsh` files |

**Buttons.** A button is a rectangle of the background, `x2 − x1` pixels wide and `y2 − y1` high. When it is pressed, the same rectangle is taken from the picture whose number is behind `BMP`. With `DARKEN` there is no such picture and the program changes the background itself.

**Seek bar.** `SeekImage` lies over the window with the same places. A grey pixel is part of the bar, and its brightness from 0 to 255 is the position in the song. So the bar can have any shape. The part that has been played is shown from `BackgroundImagePressed1`.

**Volume.** With `BMP`, all frames stand side by side in one picture and one is shown for each level. The level of a click is read from the grey picture, where 255 is full. With `BAR`, the picture is moved along the rectangle. The same set of keys with `Pitch` instead of `Volume` is for the speed.

**Equalizer.** The frames of `EqualizerBmp` stand side by side, from the lowest level to the highest.

**Fonts.** A font picture has its letters in rows, all of the same size. The size and the distance are in keys such as `FontSize` and `FontSpacing`. The colour of the last pixel at the bottom right is see-through, unless `FontTransparent` says no. The rows are:

| Font | Row | Characters |
|---|---|---|
| text | 1 | `a` to `z`, `"`, `@` |
| text | 2 | `0123456789;_:()-'!_+\/[]*&%.=$#` |
| text | 3 | `åöä?*,` |
| time | 1 | `0123456789:` and a blank |
| volume and pitch | 1 | `0123456789%` and a blank |

If the size is missing, the width of the picture divided by the number of characters in the first row is used.

**Playlist.** The keys that start with `Playlist` give a second window with its own background, buttons, font and colours.

## Open questions and notes

- The two readers are not independent. The source of skinamp says in several places that it follows Noatun.
- With `DARKEN`, both make the button brighter by a fifth, not darker. A comment in Noatun says that its author was looking for the right effect.
- Noatun leaves out the buttons for spectrum and oscilloscope.
- The pictures of some skins are not exactly magenta where they should be. skinamp accepts nearby colours.
- Still to find: the year of the first version and the makers of K-Jöfol
- Still to find: samples from K-Jöfol itself

## Sources

- [Source of the loader of Noatun](https://github.com/iegor/kdemultimedia/blob/722cbafcffe1b58a712c6534119d1016060413cc/noatun/modules/kjofol-skin/kjloader.cpp)
- [the reader of the text file](https://github.com/iegor/kdemultimedia/blob/722cbafcffe1b58a712c6534119d1016060413cc/noatun/modules/kjofol-skin/parser.cpp)
- [buttons](https://github.com/iegor/kdemultimedia/blob/722cbafcffe1b58a712c6534119d1016060413cc/noatun/modules/kjofol-skin/kjbutton.cpp)
- [seek bar](https://github.com/iegor/kdemultimedia/blob/722cbafcffe1b58a712c6534119d1016060413cc/noatun/modules/kjofol-skin/kjseeker.cpp)
- [sliders](https://github.com/iegor/kdemultimedia/blob/722cbafcffe1b58a712c6534119d1016060413cc/noatun/modules/kjofol-skin/kjsliders.cpp)
- [fonts](https://github.com/iegor/kdemultimedia/blob/722cbafcffe1b58a712c6534119d1016060413cc/noatun/modules/kjofol-skin/kjfont.cpp)
- [Source of the converter of skinamp](https://github.com/RaresBaa/skinamp/blob/3f965a60ce2ad47e93e98a5aad3b48730c1169cd/src/renderer/skins/import/kjofol.ts)
- [the reader of the text file](https://github.com/RaresBaa/skinamp/blob/3f965a60ce2ad47e93e98a5aad3b48730c1169cd/src/renderer/skins/import/kjofolRc.ts)
