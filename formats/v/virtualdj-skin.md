---
id: virtualdj-skin
name: "VirtualDJ skin"
also_known_as: []
kinds: ["raster", "document, catalogue or container"]
extensions: ["zip", "xml"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["Atomix Development"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["the skins of versions before 8", "dates", "samples"]
---

# VirtualDJ skin

The look of the DJ program VirtualDJ: one large picture with everything on it, and an XML file that says which piece belongs where and what it does. This page describes skins for VirtualDJ 8 and later.

## How to recognise it

A ZIP archive with an XML file whose first element is `<skin>`, and a PNG picture, often of the same name. Unpacked it is a folder below `Skins` in the program's own folder.

## Versions and variants

The attribute `version` of `<skin>` gives the version of the skin rules. The maker's example has 8. A skin published in 2021 has 2020.

## What opens it

| Program | What it does |
|---|---|
| VirtualDJ | shows the skin |
| any ZIP program and picture viewer | shows the pieces on the large picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Skin SDK](https://virtualdj.com/wiki/Skin%20SDK.html), the maker's description
- [Button](https://virtualdj.com/wiki/Skin_Button.html), [Slider](https://virtualdj.com/wiki/Skin_slider.html), [Font](https://virtualdj.com/wiki/Skin%20Font.html) and [Browser](https://virtualdj.com/wiki/Skin%20Browser.html), pages of the same manual on single elements
- [Minimal Essentials.xml](https://github.com/kgryte/virtualdj-skin-minimal-essentials/blob/158b9b38964d94f2efbf888cb4035d52454ec342/Minimal%20Essentials.xml), a complete skin by a user, derived from one of the maker's

## Samples

- [Minimal Essentials](https://github.com/kgryte/virtualdj-skin-minimal-essentials/blob/158b9b38964d94f2efbf888cb4035d52454ec342/README.md), a skin on GitHub, loose files

## Original software

VirtualDJ, a program for playing and mixing music.

## Related formats

- [Mixxx skin](../m/mixxx-skin.md), for a free program of the same kind
- [PNG](../p/png.md), the usual form of the picture

## Technical specification

### Files
- The picture, PNG, or also BMP or JPEG.
- The XML file. If it names no picture, the program takes the one with the same name as the XML file.
- An optional preview picture, best 600 by 338 pixels, and pictures for extra windows.

### Picture
The upper part has the size of the window and shows its background. Below or beside it lie loose pieces, such as pressed buttons and handles of sliders. The XML file finds them by x and y, counted in pixels from the top left corner.

### The first element
`<skin>` has the attributes `name`, `version`, `width`, `height`, `nbdecks` (number of decks), `comment`, `author`, `image` and `preview`. `breakline` and `breakline2` are two heights between which the picture is stretched on a taller screen, usually in the list of songs.

### Parts

| Element | Meaning |
| --- | --- |
| `<button>`, `<slider>` | something to click or to move |
| `<rhythmzone>`, `<scratchwave>`, `<songpos>` | drawings of the sound and the place in the song |
| `<browser>` | list of songs |
| `<cover>`, `<video>`, `<logo>` | pictures filled in by the program |
| `<square>`, `<circle>`, `<line>` | drawn shapes |
| `<define>`, `<font>` | names for colours and fonts |
| `<group>`, `<panel>`, `<deck>`, `<window>`, `<stack>` | keep other elements together |

An element has `<pos x="" y=""/>` for its place on screen and `<size width="" height=""/>`. Numbers may be sums, such as `1890+100`. A number that starts with `+` or `-` counts from the element around it.

### States
Inside a button, `<up>` or `<off>` gives the normal look, `<down>` or `<on>` the pressed one, `<over>` the look under the mouse and `<selected>` the switched-on one. Each names a place in the large picture with `x` and `y`, or draws a shape instead: `shape` (`square`, `circle`), `color`, `border`, `border_size`, `radius`, and `gradient` with a second colour `color2`.

A black-and-white piece of the picture can limit the visible area (`clipmask`) or the area that takes clicks (`mousemask`).

A slider has an `orientation`: `horizontal`, `vertical`, `circle`, `round` or `2d`. A round knob can be a strip of pictures, one for each position. `nb` is their number and `nbx` how many lie side by side.

What a button does is a line in VDJ Script, the program's own command language, in the attribute `action`.

## Open questions and notes

The older skins for versions before 8 were not looked for.

## Sources

- Date: no source
- [VirtualDJ, download page](https://virtualdj.com/download/index.html)
- [Skin SDK](https://virtualdj.com/wiki/Skin%20SDK.html)
- [Button](https://virtualdj.com/wiki/Skin_Button.html)
- [Slider](https://virtualdj.com/wiki/Skin_slider.html)
- [Font](https://virtualdj.com/wiki/Skin%20Font.html)
- [Browser](https://virtualdj.com/wiki/Skin%20Browser.html)
- [Minimal Essentials.xml](https://github.com/kgryte/virtualdj-skin-minimal-essentials/blob/158b9b38964d94f2efbf888cb4035d52454ec342/Minimal%20Essentials.xml)
