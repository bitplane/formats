---
id: flash-xfl
name: "Flash and Animate document, XML (XFL, ZIP FLA)"
also_known_as: ["XFL", "FLA from Flash CS5 on"]
kinds: ["animation", "vector", "document, catalogue or container"]
extensions: ["fla", "xfl"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["Adobe"]
first_released: "2010"
date_basis: "sourced: [FLA and XFL version differences](https://github.com/jindrapetrik/jpexs-fla-convert/blob/d83b2cdfa8d8aa81afcee9eac5fe012248a00e8b/FLA_VERSION_DIFF.md) (Flash CS5; CS4 of 2008 already used XFL for exchange with other programs)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: ["Q138081640"]
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["versions", "specification"]
---

# Flash and Animate document, XML (XFL, ZIP FLA)

The working file of Adobe Flash Professional CS5 and later and of Adobe Animate. It is a folder of XML files with the pictures and sounds beside them, or the same folder packed as a ZIP with the ending `.fla`. Older `.fla` files are [binary](../f/flash-fla-binary.md) and have nothing in common with it except the pictures and sounds, which are stored in the same way.

## How to recognise it

- As a ZIP: ending `.fla`, begins with `PK`, and holds an entry `DOMDocument.xml`.
- As a folder: `DOMDocument.xml` beside a small file with the ending `.xfl`. That file holds only the text `PROXY-CS5`; the document is in the other files.
- The root element of `DOMDocument.xml` is `DOMDocument` in the namespace `http://ns.adobe.com/xfl/2008/`.
- A `.fla` that begins with D0 CF 11 E0 is the [older binary format](../f/flash-fla-binary.md).

## Versions and variants

The attribute `xflVersion` of the root element is 2.0 for Flash CS5, 2.1 for CS5.5 and 2.2 for CS6. The values of later programs were not found. Flash CS4 used an XFL for exchange, while its own files were still binary.

## What opens it

| Program | What it does |
|---|---|
| Adobe Animate, Adobe Flash Professional CS5 and later | the original programs |
| [JPEXS FLA Convert](https://github.com/jindrapetrik/jpexs-fla-convert/blob/d83b2cdfa8d8aa81afcee9eac5fe012248a00e8b/README.md) (Java) | converts to and from the binary versions |
| [AniCraft](https://github.com/storytold/anicraft/blob/b7c4984d8405c4acc3a69d625372a918288a9334/docs/adr/0009-xfl-import.md) (Rust, partly AI-written) | opens the ZIP and the folder |
| [fla-viewer](https://github.com/lifeart/fla-viewer/blob/98387bb900f49bb2381a6e3f4d283285af801036/README.md) (TypeScript, partly AI-written) | plays documents in a browser |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [XML schema for XFL](https://github.com/jindrapetrik/xfl-schema/blob/8b40ddaa5184e86fb0a0c6e96e5bcfebd1a9621f/xfl.xsd), made by the author of JPEXS from files; its [readme](https://github.com/jindrapetrik/xfl-schema/blob/8b40ddaa5184e86fb0a0c6e96e5bcfebd1a9621f/README.md) says that it may be incomplete or wrong in places.
- [Schema for the TLF text part](https://github.com/jindrapetrik/xfl-schema/blob/8b40ddaa5184e86fb0a0c6e96e5bcfebd1a9621f/textLayout.xsd)
- [FLA and XFL version differences](https://github.com/jindrapetrik/jpexs-fla-convert/blob/d83b2cdfa8d8aa81afcee9eac5fe012248a00e8b/FLA_VERSION_DIFF.md)
- No full description by Adobe was found.

## Samples

None recorded yet.

## Original software

Adobe Flash Professional CS5 to CC, Adobe Animate.

## Related formats

- [Flash source document, binary (FLA, SPA)](../f/flash-fla-binary.md), the format before it.
- [SWF](../s/swf.md), the finished film.
- [AniCraft project](../a/anicraft.md), [Adobe After Effects project](../a/after-effects-project.md), [Figma FIG](../f/figma-fig.md), working files of other programs.

## Technical specification

#### Files

| Name | Content |
| --- | --- |
| `DOMDocument.xml` | stage, scenes, list of the library |
| `LIBRARY/….xml` | one file for each symbol, root element `DOMSymbolItem` |
| `LIBRARY/…` | the imported pictures and sounds as files, if they were kept |
| `bin/….dat` | pictures and sounds as Flash keeps them |
| `PublishSettings.xml` | settings for making the film |
| `META-INF/metadata.xml` | description in XMP |
| `mimetype` | the text `application/vnd.adobe.xfl` |

In ZIP files written by Flash and Animate the end record gives a size of the directory that is 54 bytes too large if `mimetype` is not the first entry. A strict ZIP reader then calls the file damaged.

#### The document
`DOMDocument` has the attributes `width` and `height` (pixels, 550 and 400 if absent), `backgroundColor` (`#ffffff` if absent) and `frameRate` (24 if absent). Its children are `folders`, `fonts`, `media`, `symbols` (with an `Include` and its `href` for each file in `LIBRARY`) and `timelines`, one `DOMTimeline` for each scene.

A timeline has `layers` with `DOMLayer`, each layer `frames` with `DOMFrame`, each frame `elements`. The first layer in the file is the top one. A layer has a name, a colour for outlines, `visible`, `locked`, a `layerType` (normal, folder, mask or guide). `parentLayerIndex` gives the folder, mask or guide that a layer belongs to; it counts the layers of the file from 0. A frame has `index`, its first frame from 0, and `duration`. `tweenType` is `none`, `motion` (classic tween), `shape`, `motion object` or `IK pose` (bones).

The elements of a frame are drawn in their order. They are `DOMShape`, `DOMGroup` with `members`, `DOMSymbolInstance`, `DOMBitmapInstance`, `DOMVideoInstance`, `DOMRectangleObject`, `DOMOvalObject` and several kinds of text. Instances name their library item in `libraryItemName`. The matrix has the attributes a, b, c, d, tx and ty; here tx and ty are pixels.

#### Shapes
`DOMShape` has lists `fills`, `strokes` and `edges`. A `FillStyle` or `StrokeStyle` has an `index` that counts from 1. Fills are `SolidColor` (`color` as `#rrggbb`, `alpha` 0 to 1), `LinearGradient`, `RadialGradient` (with `GradientEntry` steps, `ratio` 0 to 1) and `BitmapFill` (`bitmapPath` is the name in the library). Strokes are `SolidStroke`, `DashedStroke`, `DottedStroke`, `RaggedStroke`, `StippleStroke` and `HatchedStroke`, with the width in `weight` and a fill inside.

Each `Edge` has `fillStyle0` (the area to the left), `fillStyle1` (to the right) and `strokeStyle`; 0 or absent means none. The path is in the attribute `edges`:

| Sign | Followed by | Meaning |
| --- | --- | --- |
| `!` | x y | move the pen |
| `S` | number | selected in the editor: 1 fill 0, 2 fill 1, 4 line, added up |
| `\|` or `/` | x y | straight line |
| `[` or `]` | cx cy x y | quadratic curve with one control point |

All points are absolute and in twips (1/20 pixel). A number is written in decimal, or as `#` and hexadecimal digits with a point: `#1A.80` is 26.5. Before the point stand up to 6 digits, which are a signed 24-bit number, after it 2 digits for 1/256. So `#FFFFFF.80` is −0.5: the fraction is always added.

An edge can have the attribute `cubics` instead, with the cubic curves as the user drew them. It is there for editing; the same line is also in the quadratic edges.

#### Pictures and sounds
`DOMBitmapItem` in `media` has the name, `href` with the file in `LIBRARY`, `bitmapDataHRef` with the file in `bin`, and the frame in twips (`frameLeft`, `frameRight`, `frameTop`, `frameBottom`). The `.dat` file is byte for byte what a `Media` stream of the [binary format](../f/flash-fla-binary.md) holds: a JPEG, or the lossless layout described there. `DOMSoundItem` works in the same way with `soundDataHRef`; its attributes `format` and `sampleCount` tell how to read samples without a head.

## Open questions and notes

- Readers treat the hexadecimal numbers differently. JPEXS and the edge reader shared by the Craft programs work as described above. If only one digit stands after the point, both read it as the first of two (`#A.8` is 10.5). fla-viewer takes a number as negative only if it has at least 6 digits before the point, and then takes the fraction away instead of adding it.
- The list of files follows the JPEXS version notes. Not every file has all of them.
- Still to find: values of xflVersion after CS6
- Still to find: differences of the XFL files of CS4

## Sources

- [Shape writer of JPEXS FLA Convert](https://github.com/jindrapetrik/jpexs-fla-convert/blob/d83b2cdfa8d8aa81afcee9eac5fe012248a00e8b/src/com/jpexs/flash/fla/exporter/XflShapeWriter.java)
- [Exporter of JPEXS FLA Convert](https://github.com/jindrapetrik/jpexs-fla-convert/blob/d83b2cdfa8d8aa81afcee9eac5fe012248a00e8b/src/com/jpexs/flash/fla/exporter/BinaryFlaToXflExporter.java)
- [Bitmap writer of JPEXS FLA Convert](https://github.com/jindrapetrik/jpexs-fla-convert/blob/d83b2cdfa8d8aa81afcee9eac5fe012248a00e8b/src/com/jpexs/flash/fla/exporter/XflBitmapWriter.java)
- [XFL version numbers in JPEXS FLA Convert](https://github.com/jindrapetrik/jpexs-fla-convert/blob/d83b2cdfa8d8aa81afcee9eac5fe012248a00e8b/src/com/jpexs/flash/fla/exporter/XflFormatVersion.java)
- [Number reader in JPEXS FLA Convert](https://github.com/jindrapetrik/jpexs-fla-convert/blob/d83b2cdfa8d8aa81afcee9eac5fe012248a00e8b/src/com/jpexs/flash/fla/converter/FlaWriter.java)
- [Edge reader of the Craft programs](https://github.com/storytold/craft-libs/blob/1fd98a766da9e9006a2068046a531899a016e1cc/crates/xfl/src/edges.rs)
- [Importer of AniCraft](https://github.com/storytold/anicraft/blob/b7c4984d8405c4acc3a69d625372a918288a9334/crates/xfl/src/import.rs)
- [Note on the ZIP end record in AniCraft](https://github.com/storytold/anicraft/blob/b7c4984d8405c4acc3a69d625372a918288a9334/crates/xfl/src/end_record.rs)
- [Edge decoder of fla-viewer](https://github.com/lifeart/fla-viewer/blob/98387bb900f49bb2381a6e3f4d283285af801036/src/edge-decoder.ts)
- [XML schema for XFL](https://github.com/jindrapetrik/xfl-schema/blob/8b40ddaa5184e86fb0a0c6e96e5bcfebd1a9621f/xfl.xsd)
- [readme](https://github.com/jindrapetrik/xfl-schema/blob/8b40ddaa5184e86fb0a0c6e96e5bcfebd1a9621f/README.md)
- [Schema for the TLF text part](https://github.com/jindrapetrik/xfl-schema/blob/8b40ddaa5184e86fb0a0c6e96e5bcfebd1a9621f/textLayout.xsd)
- [FLA and XFL version differences](https://github.com/jindrapetrik/jpexs-fla-convert/blob/d83b2cdfa8d8aa81afcee9eac5fe012248a00e8b/FLA_VERSION_DIFF.md)
