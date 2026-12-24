---
id: smplayer-theme
name: "SMPlayer theme and skin"
also_known_as: ["SMPlayer icon theme", "SMPlayer skin"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["rcc", "css"]
mime_types: []
platforms: ["Windows", "Linux"]
developers: ["SMPlayer project"]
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
needs: ["date"]
---

# SMPlayer theme and skin

Pictures and a style sheet that change the look of the video player SMPlayer. A *theme* replaces the icons of the usual window. A *skin* gives the pictures and colours for a second kind of window with a drawn control bar.

## How to recognise it

A folder with a `.rcc` file of the same name, such as `Black/Black.rcc`. A skin has a file `main.css` next to it.

## Versions and variants

- **Icon theme**: only the `.rcc` file, with pictures named as in the program.
- **Skin**: the same, and `main.css`.

## What opens it

| Program | What it does |
|---|---|
| SMPlayer | uses both |
| qrc2zip (Go) | unpacks the `.rcc` file, see [Qt binary resource file](../q/qt-binary-resource.md) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No description was found. The page follows the source of the player and the themes of its makers.

## Samples

- [smplayer-skins](https://github.com/smplayer-dev/smplayer-skins/blob/c3d8454ffa2e97190a6da5c0fb8d62bafaa7de20/README.txt) and [smplayer-themes](https://github.com/smplayer-dev/smplayer-themes/blob/db50b8a875aa051faf4ab35471757fa1ece6e67e/Makefile), by the makers of the player, hold the pictures and the lists from which the `.rcc` files are made.

## Original software

The skins of the makers were taken over from the player UMPlayer.

## Related formats

- [Qt binary resource file](../q/qt-binary-resource.md), the archive with the pictures.
- [MPlayer skin](../m/mplayer-skin.md) is for MPlayer's own window, and is another format.

## Technical specification

The player looks for a folder with the name of the theme, first in the user's settings under `themes`, then in its own folder `themes`. If the folder holds a file with the same name and the ending `.rcc`, the pictures come from it. Otherwise they are read from the folder as single files.

Inside the archive the pictures lie in a folder with the name of the theme. A picture is asked for by name. If the name has no ending, `.png` is added. What is missing comes from the program.

**Style sheet of a skin**

`main.css` is a style sheet of the Qt library. Lines starting with `qproperty-` name the pictures:

| Part | Pictures |
|---|---|
| `IconSetter` | `backward`, `previous`, `playPause`, `stop`, `record`, `next`, `forward`, `repeat`, `shuffle` |
| `MediaPanel` | `bgLeft`, `bgCenter`, `bgRight`: the background of the display |
| `#panel-seeker` | `left`, `center`, `right`, `knob`, `progress`, `buffering`: the bar for the place in the film |
| `#volume-control-panel` | `mute`, `max`, `fullscreen`, `playlist`, `equalizer`, `volumebar`, `volumebarProgress`, `volumeKnob` |

**Pictures of a skin**

A button picture holds four states of the same height below each other: normal, under the mouse, pressed, disabled. The knob of the seek bar is made the same way.

The pictures for `playPause`, `repeat` and `shuffle` also have two columns, one for off and one for on.

The middle parts of a bar are repeated from left to right. The end parts are drawn once.

## Open questions and notes

- A list of file endings gives `.rcc` as "Mplayer skin". MPlayer's own skins have no such file, so SMPlayer is probably meant.

## Sources

- Date: no source
- [images.cpp, looks for the pictures](https://github.com/smplayer-dev/smplayer/blob/1564fe0f03eba54ba6f0a753286b59e72c89cd64/src/images.cpp)
- [qpropertysetter.cpp](https://github.com/smplayer-dev/smplayer/blob/1564fe0f03eba54ba6f0a753286b59e72c89cd64/src/skingui/qpropertysetter.cpp)
- [panelseeker.cpp](https://github.com/smplayer-dev/smplayer/blob/1564fe0f03eba54ba6f0a753286b59e72c89cd64/src/skingui/panelseeker.cpp)
- [volumecontrolpanel.cpp](https://github.com/smplayer-dev/smplayer/blob/1564fe0f03eba54ba6f0a753286b59e72c89cd64/src/skingui/volumecontrolpanel.cpp)
- [README of smplayer-skins](https://github.com/smplayer-dev/smplayer-skins/blob/c3d8454ffa2e97190a6da5c0fb8d62bafaa7de20/README.txt)
- [main.css of the skin Black](https://github.com/smplayer-dev/smplayer-skins/blob/c3d8454ffa2e97190a6da5c0fb8d62bafaa7de20/themes/Black/main.css)
- [Black.qrc](https://github.com/smplayer-dev/smplayer-skins/blob/c3d8454ffa2e97190a6da5c0fb8d62bafaa7de20/themes/Black.qrc)
- [Makefile of smplayer-skins](https://github.com/smplayer-dev/smplayer-skins/blob/c3d8454ffa2e97190a6da5c0fb8d62bafaa7de20/Makefile)
- [Makefile of smplayer-themes](https://github.com/smplayer-dev/smplayer-themes/blob/db50b8a875aa051faf4ab35471757fa1ece6e67e/Makefile)
