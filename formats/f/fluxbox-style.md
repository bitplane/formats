---
id: fluxbox-style
name: "Fluxbox style"
also_known_as: ["Fluxbox theme"]
kinds: ["document, catalogue or container"]
extensions: ["cfg"]
mime_types: []
platforms: ["Linux", "Unix"]
developers: ["Henrik Kinnunen"]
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
needs: ["first release", "samples"]
---

# Fluxbox style

The look of Fluxbox, a window manager for the X desktop. Most of it is written as text: colours, borders and named fill patterns that the program draws itself. Small pictures for buttons and backgrounds can be added. Fluxbox comes from Blackbox, and Blackbox styles work with changes.

## How to recognise it

A text file of X resources, `key: value`, with keys such as `window.title.focus`, `menu.frame.color` and `toolbar.clock`. It is either a single file or a folder with `theme.cfg` or `style.cfg` and often a subfolder `pixmaps`. Comments start with `!`.

## Versions and variants

- A single text file, without pictures or with pictures beside it.
- A folder with `theme.cfg`. If that is missing the program takes `style.cfg`.

Styles are usually passed on as a tar archive.

## What opens it

| Program | What it does |
|---|---|
| Fluxbox | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [fluxbox-style(5)](https://github.com/fluxbox/fluxbox/blob/4f96f9e717ba5dc73462d4716afa0375167ac06a/doc/asciidoc/fluxbox-style.txt), the makers' manual with all keys
- [Theme.cc](https://github.com/fluxbox/fluxbox/blob/4f96f9e717ba5dc73462d4716afa0375167ac06a/src/FbTk/Theme.cc), [ThemeItems.cc](https://github.com/fluxbox/fluxbox/blob/4f96f9e717ba5dc73462d4716afa0375167ac06a/src/FbTk/ThemeItems.cc) and [Texture.cc](https://github.com/fluxbox/fluxbox/blob/4f96f9e717ba5dc73462d4716afa0375167ac06a/src/FbTk/Texture.cc): the program's reader

## Samples

None recorded yet.

## Original software

Fluxbox, a free window manager for the X Window System.

## Related formats

- [XPM](../x/xpm.md), the picture form that the manual uses
- [IceWM theme](../i/icewm-theme.md), of another window manager

## Technical specification

### Keys

The keys are X resources. A star stands for any parts of a key, so `*textColor` sets the colour of every text. A more exact key wins over one with a star.

| Beginning | Part of the screen |
|---|---|
| `window.` | title bar, buttons, handle and frame of windows |
| `menu.` | menu |
| `toolbar.` | bar with workspace name, window list and clock |
| `slit.` | strip for small programs |
| `background` | picture or pattern behind everything |

`focus` and `unfocus` in a key tell apart the active window and the others.

### Fill patterns

A value for an area is a row of words. Large and small letters are the same.

| Choice | Words |
|---|---|
| Surface | `Flat`, `Raised`, `Sunken` |
| Colouring | `Solid`, `Gradient` |
| Direction of a gradient | `Horizontal`, `Vertical`, `Diagonal`, `CrossDiagonal`, `PipeCross`, `Elliptic`, `Rectangle`, `Pyramid` |
| Edge | `Bevel1` (at the edge), `Bevel2` (one pixel further in) |
| Lines | `Interlaced`: every other line has another colour |

`ParentRelative` instead of these words lets the area below show through. Three further keys belong to the pattern: `.color`, `.colorTo` for the end of a gradient or, on a `Solid` area with `Interlaced`, for the other lines, and `.pixmap` for a picture that is used instead.

```
toolbar.clock: Raised Gradient Diagonal Bevel1
toolbar.clock.color: rgb:8/6/4
toolbar.clock.colorTo: rgb:4/3/2
```

If a gradient has no direction the program takes `Diagonal`. If a colour is missing it takes dark grey for `.color` and white for `.colorTo`.

Colours are written `#rrggbb`, `rgb:r/g/b` or as an X colour name.

### Pictures

Buttons have a picture for the active window, one for the others and one for the pressed state, for example `window.close.pixmap`, `window.close.unfocus.pixmap` and `window.close.pressed.pixmap`.

The program first takes the file name as it is written. If there is no such file it looks for the bare name in the style's folder and then in its subfolder `pixmaps`. The ending decides which reader is used. XPM is one possibility; other forms depend on the library Imlib2.

## Open questions and notes

- The manual gives the parts of `rgb:` as numbers from 0 to 255. X itself reads them as hexadecimal digits.
- `Invert` and `Tiled` are also accepted by the program but not explained in the manual.

## Sources

- Date: no source
- [Fluxbox: Image.cc](https://github.com/fluxbox/fluxbox/blob/4f96f9e717ba5dc73462d4716afa0375167ac06a/src/FbTk/Image.cc), [ImageXPM.cc](https://github.com/fluxbox/fluxbox/blob/4f96f9e717ba5dc73462d4716afa0375167ac06a/src/FbTk/ImageXPM.cc) and [ImageImlib2.cc](https://github.com/fluxbox/fluxbox/blob/4f96f9e717ba5dc73462d4716afa0375167ac06a/src/FbTk/ImageImlib2.cc)
- [fluxbox-style(5)](https://github.com/fluxbox/fluxbox/blob/4f96f9e717ba5dc73462d4716afa0375167ac06a/doc/asciidoc/fluxbox-style.txt)
- [Theme.cc](https://github.com/fluxbox/fluxbox/blob/4f96f9e717ba5dc73462d4716afa0375167ac06a/src/FbTk/Theme.cc)
- [ThemeItems.cc](https://github.com/fluxbox/fluxbox/blob/4f96f9e717ba5dc73462d4716afa0375167ac06a/src/FbTk/ThemeItems.cc)
- [Texture.cc](https://github.com/fluxbox/fluxbox/blob/4f96f9e717ba5dc73462d4716afa0375167ac06a/src/FbTk/Texture.cc)
