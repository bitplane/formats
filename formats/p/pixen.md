---
id: pixen
name: "Pixen image and animation"
also_known_as: ["PXI", "PXA"]
kinds: ["raster", "animation"]
extensions: ["pxi", "pxa", "pxpattern"]
mime_types: []
platforms: ["macOS"]
developers: ["Pixen Project"]
first_released: "<=2005"
date_basis: "sourced limit: the oldest year in the source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "MIME type"]
---

# Pixen image and animation

The files of Pixen, an editor for pixel art on the Mac. A `.pxi` file is a picture with layers and a palette. A `.pxa` is an animation: a folder with one `.pxi` for each frame. A `.pxpattern` file holds patterns for painting.

## How to recognise it

The extensions are `.pxi`, `.pxa` and `.pxpattern`. A `.pxi` is an object archive of the Mac's own system. The type names are `com.Pixen.pxim` and `com.Pixen.pxan`, and in older versions `com.opensword.pxim` and `com.opensword.pxan`. The vector program Pixie also uses `.pxi`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Pixen](https://pixenapp.com/mac/) | the original program, still sold for the Mac |
| [Pixen, older source](https://github.com/mrcharles/Pixen/blob/aa1ee5e45781cc97b2eb124e114643831cfb1072/Pixel%20Art%20Core/Canvas/PXCanvas_Archiving.m) | open copy of an older version |

## Documentation

- [`PXCanvas_Archiving.m`](https://github.com/mrcharles/Pixen/blob/aa1ee5e45781cc97b2eb124e114643831cfb1072/Pixel%20Art%20Core/Canvas/PXCanvas_Archiving.m) and [`PXLayer.m`](https://github.com/mrcharles/Pixen/blob/aa1ee5e45781cc97b2eb124e114643831cfb1072/Pixel%20Art%20Core/Layers/PXLayer.m): what a `.pxi` holds
- [`PXAnimationDocument.m`](https://github.com/mrcharles/Pixen/blob/aa1ee5e45781cc97b2eb124e114643831cfb1072/Pixen%20Application/Animation/PXAnimationDocument.m): the folder of an animation
- [`PXPattern.m`](https://github.com/mrcharles/Pixen/blob/aa1ee5e45781cc97b2eb124e114643831cfb1072/Pixen%20Application/Tools/Patterns/PXPattern.m): the patterns
- [TrID: Pixie vector graphic](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/pxi-vec.trid.xml): the other format with this extension
- [`Constants.m`](https://github.com/mrcharles/Pixen/blob/aa1ee5e45781cc97b2eb124e114643831cfb1072/Other%20Sources/Constants%20and%20Keys/Constants.m): the extensions and type names

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From the source of the older version.

A `.pxi` is written with Apple's class `NSKeyedArchiver`. The picture has the keys `layers`, `palette`, `bgConfig`, `grid`, `previewSize` and `wraps`. A layer has a name, an opacity, a flag for visible and its image.

A `.pxa` folder holds `0.pxi`, `1.pxi` and so on, and `CelData.plist` with the data of the frames.

A `.pxpattern` is an archive too. It holds a list of patterns, each with a size and the points that are black.

## Open questions and notes

None recorded yet.

## Sources

- [`PXCanvas_Archiving.m`](https://github.com/mrcharles/Pixen/blob/aa1ee5e45781cc97b2eb124e114643831cfb1072/Pixel%20Art%20Core/Canvas/PXCanvas_Archiving.m)
- [`PXLayer.m`](https://github.com/mrcharles/Pixen/blob/aa1ee5e45781cc97b2eb124e114643831cfb1072/Pixel%20Art%20Core/Layers/PXLayer.m)
- [`PXAnimationDocument.m`](https://github.com/mrcharles/Pixen/blob/aa1ee5e45781cc97b2eb124e114643831cfb1072/Pixen%20Application/Animation/PXAnimationDocument.m)
- [`PXPattern.m`](https://github.com/mrcharles/Pixen/blob/aa1ee5e45781cc97b2eb124e114643831cfb1072/Pixen%20Application/Tools/Patterns/PXPattern.m)
- [TrID: Pixie vector graphic](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/pxi-vec.trid.xml)
- [`Constants.m`](https://github.com/mrcharles/Pixen/blob/aa1ee5e45781cc97b2eb124e114643831cfb1072/Other%20Sources/Constants%20and%20Keys/Constants.m)
