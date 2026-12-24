---
id: npsd-nps-image-editor
name: "NPSD (NPS Image Editor document)"
also_known_as: ["NPS Image Editor Document"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["npsd"]
mime_types: []
platforms: ["Windows", "macOS", "Linux", "Android", "iOS", "Web browser"]
developers: ["Lyosha Blinnikov"]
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
needs: ["date", "samples"]
---

# NPSD (NPS Image Editor document)

The format of NPS Image Editor for pictures with layers and animations. It is a ZIP archive with ordinary picture files for the layers and small INI texts that describe them.

## How to recognise it

A ZIP archive with a file `document.ini`. In it, the section `[NPSD]` has the line `Signature = $OBSIDIAN$`.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| 1.0 | taken if the file gives no version | description |
| 1.2 | `Opacity` and `BlendingMode` of a layer | description |
| 1.3 | outline, grey layers, masks | description |
| 1.4 | palettes and other colour modes, animation | description |

## What opens it

| Program | What it does |
|---|---|
| NPS Image Editor | reads and writes; the program is closed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NPSD file format](http://nps.nookkin.com/help/for_developers/npsd_file_format.htm): the maker's description, meant for other programs.
- Two searches of public code found no reader.

## Samples

None recorded yet.

## Original software

[NPS Image Editor](http://nps.nookkin.com/), free, for Windows, macOS, Linux, Android and iOS, and in the browser.

## Related formats

None known.

## Technical specification

The archive has `document.ini` and the folders `layers/` and `resources/`. All three have to be there.

**`document.ini`**

| Section | Names |
| --- | --- |
| `[NPSD]` | `Signature`, `FormatVersion` (three numbers with dots), `CompatibilityFailMessage` |
| `[Document]` | `LayerFileFormat`, `Thumbnail`, `ActiveLayer`; from 1.4 `GlobalColorMode`, `FrameMode`, `SupportsAnimation`, `SupportsSemitransparentPalette`, `TransparentBackgroundColor` |
| `[Meta]` | free notes |

**Layers.** The folders in `layers/` are numbered from 0. Layer 0 is the background, and its size is the size of the picture. Every folder has a `layer.ini` with a section `[Layer]`:

| Name | From | Meaning |
| --- | --- | --- |
| `Type` | 1.0 | `Raster`. Later kinds can still give a picture file for programs that don't know them |
| `RasterDataFile` | 1.0 | the picture file of this layer |
| `Name`, `Location`, `Visible`, `Locked` | 1.0 | name, place as `x,y`, and switches |
| `Opacity` | 1.2 | 0 to 255 |
| `BlendingMode` | 1.2 | how the layer is mixed with those below it; the description has the list |
| `Outline` | 1.3 | outline of the layer |
| `ColorMode` | 1.3 | `TrueColor` or `Grayscale`; from 1.4 also `HighColor`, `WebSafe`, `Bitmap`, `Palette` and `Indexed` |
| `RasterMaskFile`, `MaskEnabled` | 1.3 | a mask: black is clear, white is opaque |
| `Palette` | 1.4 | a palette file in the maker's own `.npl` format |
| `TransparencyMode` | 1.4 | `AlphaChannel`, `AlphaBit`, `TransparentColor` or `None` |
| `AnimationFrameDelay` | 1.4 | milliseconds |
| `AnimationFrameDisposal` | 1.4 | `Default`, `Combine`, `RestoreBackground` or `RestorePrevious` |

With `Indexed`, the picture file of the layer is grey, and each grey value is a number of a colour in the palette.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [NPSD file format](http://nps.nookkin.com/help/for_developers/npsd_file_format.htm)
