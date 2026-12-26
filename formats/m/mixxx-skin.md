---
id: mixxx-skin
name: "Mixxx skin"
also_known_as: []
kinds: ["raster", "vector", "document, catalogue or container"]
extensions: ["xml", "zip"]
mime_types: []
platforms: ["Linux", "Windows", "macOS"]
developers: ["Mixxx project"]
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
needs: ["dates", "samples"]
---

# Mixxx skin

The look of Mixxx, a free program for DJs. A skin is a folder with PNG or SVG pictures, XML files for the arrangement and a style sheet.

## How to recognise it

A folder with a file `skin.xml`, whose first element is `<skin>` with `<manifest>` inside. Skins are passed on as ZIP archives and unpacked into the folder `skins` of the program.

## Versions and variants

Colour schemes work since Mixxx 1.6.0, and the element `<TrackProperty>` is new in 1.9. Since Mixxx 2.4 paths can begin with `skins:`, so that skins share files.

## What opens it

| Program | What it does |
|---|---|
| Mixxx | shows the skin |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Creating Skins](https://github.com/mixxxdj/mixxx/wiki/Creating-Skins), the project's own guide
- [colorschemeparser.cpp](https://github.com/mixxxdj/mixxx/blob/d7148f6ed987b4fbf970c4dd9990a689a6d99db0/src/skin/legacy/colorschemeparser.cpp) and [imgcolor.cpp](https://github.com/mixxxdj/mixxx/blob/d7148f6ed987b4fbf970c4dd9990a689a6d99db0/src/skin/legacy/imgcolor.cpp), the colour filters
- [paintable.cpp](https://github.com/mixxxdj/mixxx/blob/d7148f6ed987b4fbf970c4dd9990a689a6d99db0/src/widget/paintable.cpp) and [imgloader.cpp](https://github.com/mixxxdj/mixxx/blob/d7148f6ed987b4fbf970c4dd9990a689a6d99db0/src/skin/legacy/imgloader.cpp), how a picture is loaded and scaled

## Samples

- [Skins in the Mixxx source](https://github.com/mixxxdj/mixxx/tree/d7148f6ed987b4fbf970c4dd9990a689a6d99db0/res/skins)

## Original software

Mixxx, a free program for playing and mixing music.

## Related formats

- [VirtualDJ skin](../v/virtualdj-skin.md), for a sold program of the same kind
- [PNG](../p/png.md) and [SVG](../s/scalable-vector-graphics.md), the pictures inside

## Technical specification

### Files

| File | Content |
| --- | --- |
| `skin.xml` | the skin's title, author, version and licence, then the window with all its parts |
| other `.xml` files | parts used more than once, brought in with `<Template src="skin:…">` |
| `style.qss` | a Qt style sheet with colours, fonts and frames, named in `<Style>`. The name is free |
| `.png`, `.svg` | pictures |

### Parts and their pictures
Every part has `<Pos>x,y</Pos>`, counted from the top left corner, and `<Size>w,h</Size>`.

| Element | Pictures |
| --- | --- |
| `<PushButton>` | for each `<State>`, counted from 0, one `<Pressed>` and one `<Unpressed>` picture |
| `<Knob>` | one file per position. `%1` in the file name of `<Path>` stands for the number, `<NumberStates>` for how many there are |
| `<SliderComposed>` | `<Slider>` is the background, `<Handle>` the part that moves |
| `<VuMeter>` | `<PathBack>` is the empty meter, `<PathVu>` the lit one. As much of it is shown as the sound is loud |
| `<Spinny>` | `<PathBackground>`, `<PathForeground>`, `<PathGhost>` and `<PathMask>` for a turning record |

The attribute `scalemode` on a picture is `FIXED`, `STRETCH`, `STRETCH_ASPECT` (keeps the proportions) or `TILE`. Without a known value it is `FIXED`.

### Colour schemes
`<Schemes>` lists versions of the same skin in other colours. A scheme can set variables, add a style sheet, and change the pictures with `<Filters>`, applied in the order given:

| Filter | What it does to each pixel |
| --- | --- |
| `HueInv`, `Invert` | takes red, green and blue away from 255 |
| `Add` | adds `Amount` to red, green and blue, kept within 0 to 255 |
| `ScaleWhite` | multiplies the brightness by `Amount` where the saturation is below 50 |
| `HSVTweak` | for pixels within limits of hue, saturation and brightness: multiplies each by a factor and adds a constant |

Hue runs from 0 to 359 here, saturation and brightness from 0 to 255. Transparency stays as it is. If the user has chosen no scheme, the first one counts.

## Open questions and notes

- The code tries to use larger pictures on screens with small pixels. A comment names the endings `@2x` and `@3x`, but the version read asks for the plain file name.
- Qt draws the SVG files, and the guide warns that filters such as blurring don't show.

## Sources

- Date: no source
- [Creating Skins](https://github.com/mixxxdj/mixxx/wiki/Creating-Skins)
- [colorschemeparser.cpp](https://github.com/mixxxdj/mixxx/blob/d7148f6ed987b4fbf970c4dd9990a689a6d99db0/src/skin/legacy/colorschemeparser.cpp)
- [imgcolor.cpp](https://github.com/mixxxdj/mixxx/blob/d7148f6ed987b4fbf970c4dd9990a689a6d99db0/src/skin/legacy/imgcolor.cpp)
- [paintable.cpp](https://github.com/mixxxdj/mixxx/blob/d7148f6ed987b4fbf970c4dd9990a689a6d99db0/src/widget/paintable.cpp)
- [imgloader.cpp](https://github.com/mixxxdj/mixxx/blob/d7148f6ed987b4fbf970c4dd9990a689a6d99db0/src/skin/legacy/imgloader.cpp)
