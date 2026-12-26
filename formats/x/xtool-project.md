---
id: xtool-project
name: "xTool Creative Space and xTool Studio project (XCS, XS)"
also_known_as: ["XCS"]
kinds: ["vector", "raster"]
extensions: ["xcs", "xs"]
mime_types: []
platforms: []
developers: ["xTool"]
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
needs: ["date", "platform", "specification"]
---

# xTool Creative Space and xTool Studio project (XCS, XS)

The project of the programs that drive the laser cutters and engravers of xTool. It holds the drawing and the pictures, placed on the bed of the machine, and the power and speed for each part. xTool Creative Space writes `.xcs`, one JSON text; the newer xTool Studio writes `.xs`, a ZIP with JSON files in it.

## How to recognise it

- `.xcs`: JSON in UTF-8, an object with the members `canvasId`, `canvas`, `device`, `version` and usually `cover`. `canvas` is a list, and each entry has a list `displays`.
- `.xs`: a ZIP (begins with `PK`) that holds `project.json` and files `canvases/….json`.

## Versions and variants

- The `.xcs` text has a `version`, for example 1.1.24 or 1.5.8, the version of the program. The author of a writer made for 1.1.24 notes that shapes still work in 1.5.10, laser settings do not, and more fails in version 2.
- `.xs` cuts the same content into pieces, see below.

## What opens it

| Program | What it does |
|---|---|
| [xcs2svg](https://github.com/kerfwerk/xcs2svg/blob/91dc161b74ccc29cecc4f7c43f7f30ae108497e9/README.md) (Python) | turns `.xcs` and `.xs` into SVG, for LightBurn |
| [xtool-utilities](https://github.com/AdvancedResearchConsulting/xtool-utilities/blob/1de04ba74a44873afb7b6e0c761d4d6c45f4331e/convert_xcs_to_svg.py) (Python) | turns `.xcs` into SVG |
| [XCS Reader](https://github.com/usini/xcsReader/blob/7168d5cf556c6aeac80bf5f6ee0e4db4c4003dc4/README.md) (JavaScript, mostly AI-written) | shows the content of an `.xcs` in the browser |
| [xcs-thumbnail-handler](https://github.com/besarion099-hash/xcs-thumbnail-handler/blob/46131ffdb33fc6f8b28d920fe1e7ab1ace5d7527/src/xcs_cover.cpp) (C++) | shows the preview picture in Windows Explorer |
| [lbrn2xcs](https://github.com/Sand-Point-Studios-LLC/lbrn2xcs/blob/4ef46cb8c8fd15f8d28b9f7b1dca0aede1766c0e/README.md) (Python, partly AI-written) | writes `.xcs` from LightBurn projects; has a tool that lists the content of an `.xcs` |
| [xtool_xcs](https://github.com/whodafloater/xtool_xcs/blob/ef4e6e71b4fb4a8bf9bc3abcadfb16c02bf48dd1/README.md) (Python) | writes `.xcs`, also from FreeCAD |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Notes on the layout in lbrn2xcs](https://github.com/Sand-Point-Studios-LLC/lbrn2xcs/blob/4ef46cb8c8fd15f8d28b9f7b1dca0aede1766c0e/src/lbrn2xcs/xcs_out.py), found by saving known shapes with the original program.
- [Notes on the layout in xcs2svg](https://github.com/kerfwerk/xcs2svg/blob/91dc161b74ccc29cecc4f7c43f7f30ae108497e9/app/xcs2svg.py) and [on `.xs`](https://github.com/kerfwerk/xcs2svg/blob/91dc161b74ccc29cecc4f7c43f7f30ae108497e9/app/xstudio.py).
- No description by xTool was found.

## Samples

None recorded yet.

## Original software

xTool Creative Space (`.xcs`) and xTool Studio (`.xs`).

## Related formats

- [LightBurn project](../l/lightburn-project.md), the project of another laser program.
- [Scalable Vector Graphics](../s/scalable-vector-graphics.md): paths are written in the same way.

## Technical specification

#### XCS

| Member | Content |
| --- | --- |
| `canvas` | list of drawing areas |
| `canvasId` | the open one |
| `device` | the machine and the laser settings |
| `extId`, `extName` | model of the machine, such as `P3` |
| `version`, `created`, `modify` | program version, two times in milliseconds since 1970 |
| `cover` | preview picture as a `data:image/…;base64,` address, or empty |

A drawing area has `id`, `title`, `layerData` (for each colour a layer with `name`, `order`, `visible`), `groupData` and `displays`, the list of the elements.

Each element has `id`, `type`, the place `x` and `y`, `width`, `height`, `angle`, the pairs `scale`, `skew` and `pivot`, `zOrder` for the order of drawing, `visible`, `layerColor`, `groupTag` (the same for all parts of a group), `fill` and `stroke`. Measures are millimetres and y points down. Colours in `fill` and `stroke` are one decimal number, red × 65536 + green × 256 + blue.

| `type` | Content |
| --- | --- |
| `PATH` | `dPath`, a path in the notation of SVG, with `fillRule` |
| `PEN` | `points`, and `controlPoints`: for the number of a point (from 0) its two handles, the one before and the one after it |
| `POLYGON` | `dPath` or `points` |
| `LINE` | `endPoint`, counted from `x`, `y` |
| `RECT` | `width`, `height`, corner in `radius` |
| `CIRCLE` | `width`, `height` |
| `TEXT` | `text`, `style` with the font, and `charJSONs`, a list with one entry for each letter: `dPath` and its own `x`, `y`, `scale` |
| `BITMAP` | `base64`, the picture as a `data:image/…;base64,` address |

The numbers of a path are its own. xTool puts the upper left corner of the box around the path, after scaling, at `x`, `y`; the size of the path is multiplied by `scale`. `width` and `height` already are the final size. The element is turned around this corner. xtool-utilities does not move the box of the path to `x`, `y`; it takes the zero point of the path. In a `PEN` path, two handles between neighbouring points give a cubic curve, one handle a quadratic curve and none a straight line; `isClosePath` closes it.

The laser settings are in `device`, `data`, `value`: a list of pairs of the id of the drawing area and its settings. In these, `displays`, `value` is again a list of pairs, of the id of an element and its settings. `processingType` says what is done (`VECTOR_CUTTING`, `VECTOR_ENGRAVING`, `FILL_VECTOR_ENGRAVING`, `BITMAP_ENGRAVING` and others), and `data` has for each kind the `parameter` with `power`, `speed` and `repeat` under the name of the material.

#### XS

| File in the ZIP | Content |
| --- | --- |
| `project.json` | order of the drawing areas in `modules`, `canvases`; `activeDeviceId` |
| `canvases/<id>.json` | one drawing area without its elements |
| `canvases/<id>/displays-<n>.json` | a part of its elements, in `displays` |
| `vectors/<kind>/data-<n>.json` | long paths, in `entries` under a check value |
| `devices/….json`, `profiles.json` | machine and laser settings |

The elements are the same as in `.xcs`. If a path was moved out, the element has `vectorRef` with `vectorHash` (the name in `entries`), `bucketType` (the folder, `svg` if absent) and `originalField` (the member that it belongs in, `dPath` if absent).

The laser settings are arranged in another way: `profiles.json` has named sets of values, and the file of the machine lists, for each drawing area, which elements use which set (`displayIds`, `baseProfileId`) and which changes to it apply (`patchIds`).

## Open questions and notes

- Readers don't agree about `angle`: xcs2svg and XCS Reader take degrees, xtool-utilities radians.
- They don't agree about rectangles and pictures either: for xcs2svg `x`, `y` is the upper left corner, for xtool-utilities the middle. The two writers put the upper left corner there.
- `skew` is in radians. An element that was mirrored top to bottom has π as the x value of `skew` instead of a negative scale, according to lbrn2xcs; the formula in xcs2svg gives the same result.
- Still to find: what the maker's program does with the angle of a rectangle or picture

## Sources

- Date: no source
- [First writer, for version 1.1.24](https://github.com/whodafloater/xtool_xcs/blob/ef4e6e71b4fb4a8bf9bc3abcadfb16c02bf48dd1/xtool_xcs.py)
- [Program of XCS Reader](https://github.com/usini/xcsReader/blob/7168d5cf556c6aeac80bf5f6ee0e4db4c4003dc4/app.js)
- [Notes on the layout in lbrn2xcs](https://github.com/Sand-Point-Studios-LLC/lbrn2xcs/blob/4ef46cb8c8fd15f8d28b9f7b1dca0aede1766c0e/src/lbrn2xcs/xcs_out.py)
- [Notes on the layout in xcs2svg](https://github.com/kerfwerk/xcs2svg/blob/91dc161b74ccc29cecc4f7c43f7f30ae108497e9/app/xcs2svg.py)
- [on `.xs`](https://github.com/kerfwerk/xcs2svg/blob/91dc161b74ccc29cecc4f7c43f7f30ae108497e9/app/xstudio.py)
