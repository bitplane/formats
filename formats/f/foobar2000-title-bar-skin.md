---
id: foobar2000-title-bar-skin
name: "Title Bar skin for foobar2000"
also_known_as: ["foo_title skin"]
kinds: ["document, catalogue or container"]
extensions: ["xml"]
mime_types: []
platforms: ["Windows"]
developers: ["Roman Plasil"]
first_released: "<=2006"
date_basis: "sourced limit: the oldest version of the program that was found"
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

# Title Bar skin for foobar2000

The look of Title Bar, an addition to the music player foobar2000 that shows a small window with the current song. A skin is a folder with one XML file and ordinary pictures.

## How to recognise it

The folder holds a file named `skin.xml`. Its first element is `<skin>` with the attributes `author`, `name`, `width`, `height` and `anchor`.

## Versions and variants

The program was called foo_title up to version 0.8.1. Title Bar came from it. Its [list of changes](https://github.com/TheQwertiest/dotnet_title_bar/blob/090cd953392a506a66e1ce880646a3066b0fae44/CHANGELOG.md) names what was added to the skins, such as `anchor` in 0.9.2.

## What opens it

| Program | What it does |
|---|---|
| [Title Bar for foobar2000](https://github.com/TheQwertiest/dotnet_title_bar) (C#) | shows the skin |
| foo_title | shows the skin |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

[Skin format documentation](https://theqwertiest.github.io/dotnet_title_bar/docs/skin_format_documentation) of the program.
- [foo_title component](https://quiark.github.io/foo_title), the older program's page, which also describes `skin.xml`

## Samples

- [Six skins](https://github.com/TheQwertiest/dotnet_title_bar/tree/090cd953392a506a66e1ce880646a3066b0fae44/component_data/skins/stock) that come with the program: `another`, `icebox`, `milkplate`, `tag`, `thin2` and `white`
- [Skin showcase](https://theqwertiest.github.io/dotnet_title_bar/docs/skin_showcase/), skins by users

## Original software

- [Title Bar](https://github.com/TheQwertiest/dotnet_title_bar/releases), free, 0.9.4 and later
- [foo_title 0.8.1](https://github.com/Quiark/foo_title/releases) of July 2009, free, the older program. Its author asks people not to use the old pages on SourceForge.

Both need foobar2000. None of them was opened for this page.

## Related formats

- [BMP](../b/bmp.md), [PNG](../p/png.md), [JPEG](../j/jpeg.md) and [GIF](../g/gif.md) for the pictures.
- [Rainmeter skin package](../r/rainmeter-skin.md) is another skin made of a text file and pictures.

## Technical specification

**The head**

`width` and `height` are in pixels. `anchor` names the corner or side that stays in place when the skin changes its size, `top,left` if nothing is said.

**Layers**

After the head come `<layer>` elements. One can lie inside another. Each has a `<geometry>` and a `<contents>`.

| `geometry` | Place of the layer |
|---|---|
| `full` | the whole of the outer layer, less a padding on four sides |
| `absolute` | fixed size and position, counted from the left or from the right |
| `minimal` | as large as the layers inside it need |

| Kind of layer | Content |
|---|---|
| `fill-images` | three pictures: left edge, centre, right edge. The centre is stretched, or repeated with `repeat="true"` |
| `absolute-images` | one or more pictures, one over another, stretched to the layer. Moving GIF pictures work |
| `animation` | a list of pictures shown in turn, 15 a second if nothing is said |
| `album-art` | the picture of the song, with another for songs without one |
| `color` | one colour |
| `text` | up to two labels, left and right. It can change the width of the skin |
| `scrolling-text` | one label that moves, 25 pixels a second and 1000 milliseconds of rest at each end if nothing is said |
| `button` | three pictures: `normalImg`, `overImg` (pointer above it) and `downImg` (pressed), and what the button does |
| `no-content` | nothing. It only holds other layers |

- Colours are eight hexadecimal digits: opacity, red, green, blue.
- Pictures can be BMP, JPEG, PNG "and perhaps more": whatever .NET itself can read.
- Texts, sizes and positions may hold formulas of foobar2000, such as `%title%`.
- `clip` cuts inner layers at the edge of the outer one. This is so if nothing is said.

## Open questions and notes

- The example of `<skin>` in the documentation closes the element at once and shows the layers after it. An XML file can have only one outer element, so real skins may differ. None was opened.

## Sources

- Date: [foo_title: old folder of files](https://sourceforge.net/projects/foo-title/files/foo-title/), where version 0.6 is of 29 September 2006
- [foo_title component](https://quiark.github.io/foo_title), its author's page
- [Title Bar: README](https://github.com/TheQwertiest/dotnet_title_bar)
- [Title Bar: skin format documentation](https://theqwertiest.github.io/dotnet_title_bar/docs/skin_format_documentation)
