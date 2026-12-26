---
id: devexpress-skin
name: "DevExpress skin"
also_known_as: ["WinForms skin", "Skin Editor skin"]
kinds: ["document, catalogue or container", "raster", "vector"]
extensions: ["skin", "xml", "blob", "skinproj", "skinres", "skn"]
mime_types: []
platforms: ["Windows"]
developers: ["Developer Express"]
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
needs: ["specification", "date", "samples"]
---

# DevExpress skin

The look of buttons, grids, ribbons and other parts in Windows programs that are built with the DevExpress components. A skin is a folder of small pictures and an XML file that says how each picture is cut and stretched. The maker's Skin Editor writes it and packs it for use in a program.

## How to recognise it

In the open form there is a small XML file with the ending `.skin` and the first element `<SkinItems>`, with `application="DevExpress Skin Editor v2"` in the example that was read. Beside it lies a folder with `skin.xml`, whose first element is `<Skins>`, and folders of pictures.

The packed form is a pair: a `.blob` file and an `.xml` file.

## Versions and variants

- Raster skins, with PNG pictures.
- Vector skins, with SVG pictures and lists of colours that can be exchanged. The maker calls a ready set of colours a swatch.
- A full skin has all parts. A light skin has only those that differ from the skin it is based on.
- The components for Delphi and C++Builder use projects with the ending `.skinproj` and packed files with the ending `.skinres`.

## What opens it

| Program | What it does |
|---|---|
| DevExpress Skin Editor | makes and changes skins, exports the packed form |
| DevExpress WinForms and VCL components | show the skin inside a program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Blob skins](https://docs.devexpress.com/SkinEditor/118467/export-and-apply-custom-skins/blob-skins), [Create new skins](https://docs.devexpress.com/SkinEditor/2547/create-new-skins) and [Vector skins](https://docs.devexpress.com/SkinEditor/119307/create-custom-skins/working-with-vector-skins), the maker's manual
- [Skin Editor for the VCL library](https://docs.devexpress.com/VCL/150007/ExpressSkinsLibrary/skin-editor-ui)
- [Winter Joy](https://github.com/DevExpress-Examples/winforms-winter-joy-skin/blob/0e0812cfb03b3c935155635c1d6ffee0279a2edb/README.md), a skin the maker published as an example, with its [skin.xml](https://github.com/DevExpress-Examples/winforms-winter-joy-skin/blob/0e0812cfb03b3c935155635c1d6ffee0279a2edb/Skin/Winter%20Joy/winter%20joy/skin.xml)

## Samples

- [Winter Joy](https://github.com/DevExpress-Examples/winforms-winter-joy-skin/blob/0e0812cfb03b3c935155635c1d6ffee0279a2edb/README.md), in the open form

## Original software

The DevExpress components and their Skin Editor, sold to programmers.

## Related formats

- [PNG](../p/png.md) and [SVG](../s/scalable-vector-graphics.md), the pictures inside

## Technical specification

This is the open form, from the maker's example.

`Winter Joy.skin` lists one item with the name of the skin and the name of the skin it is based on.

`skin.xml` has a block for each group of components, with `SkinProduct` as its name: `Bars`, `Common`, `Editors`, `Form`, `Grid`, `NavBar`, `Ribbon`, `Tab` and so on. Within it, `<Elements>` has one entry for each part, such as a background or a button.

| Entry | Meaning |
| --- | --- |
| `<Image>` | the background picture of the part |
| `<Glyph>` | a sign drawn on top, such as the tick of a check box |
| `ImageName` | path below the skin's folder, such as `navbar\background.png` |
| `ImageCount` | how many states the picture holds |
| `Layout` | whether the states lie side by side (`Horizontal`) or one below the other (`Vertical`) |
| `Stretch` | `Stretch`, `Tile` or `NoResize` |
| `<SizingMargins>` | width of the edges kept as they are when the picture is stretched |
| `<ContentMargins>` | free space around what is shown inside |
| `<Color>`, `<ForeColor…>` | colours of background and text, by state |

A second `<Image>` inside `<ScaleInfo>` is for screens with smaller pixels. With the factor 2 its file name begins with `200dpi_`.

For a vector skin `<SvgImage>` entries name the files, one per state, such as `background[0].svg`. `<SvgPalette>` lists colours: a name, a value as three numbers for red, green and blue or as a colour name such as `White`, and a degree of cover. The colours in the SVG file are replaced by these.

## Open questions and notes

- A list of file endings gives `.skn` for skins of this maker. The maker's pages that were read don't name this ending.
- The layout of the packed files was not found described.
- Still to find: layout of the blob and skinres files
- Still to find: what a file with the ending skn is

## Sources

- Date: no source
- [Blob skins](https://docs.devexpress.com/SkinEditor/118467/export-and-apply-custom-skins/blob-skins)
- [Create new skins](https://docs.devexpress.com/SkinEditor/2547/create-new-skins)
- [Vector skins](https://docs.devexpress.com/SkinEditor/119307/create-custom-skins/working-with-vector-skins)
- [Skin Editor for the VCL library](https://docs.devexpress.com/VCL/150007/ExpressSkinsLibrary/skin-editor-ui)
- [Winter Joy](https://github.com/DevExpress-Examples/winforms-winter-joy-skin/blob/0e0812cfb03b3c935155635c1d6ffee0279a2edb/README.md)
- [skin.xml](https://github.com/DevExpress-Examples/winforms-winter-joy-skin/blob/0e0812cfb03b3c935155635c1d6ffee0279a2edb/Skin/Winter%20Joy/winter%20joy/skin.xml)
