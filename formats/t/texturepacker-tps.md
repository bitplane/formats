---
id: texturepacker-tps
name: "TexturePacker project"
also_known_as: ["TPS"]
kinds: ["texture", "document, catalogue or container"]
extensions: ["tps"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["CodeAndWeb"]
first_released: "<=2013"
date_basis: "sourced limit: a project file put on GitHub in June 2013"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification", "MIME type"]
---

# TexturePacker project

The project file of TexturePacker, a program that puts many small pictures onto one large sheet for a game. The project keeps the settings, so the sheet can be made again when a picture changes. The finished sheet is an ordinary picture with a list of positions and is not in the `.tps` file.

## How to recognise it

XML with the root element `<data version="1.0">`, and in it `<struct type="Settings">` and the key `fileFormatVersion`. The extension is `.tps`. Clarion's database files have the same extension, but they have the letters `tOpS` near the start.

## Versions and variants

The number stands in the file, under the key `fileFormatVersion`. Three were seen:

| Number | Program that wrote it |
|---|---|
| 1 | not named in the file (2013 or before) |
| 3 | 3.6.0 |
| 4 | 5.3.0 |

## What opens it

| Program | What it does |
|---|---|
| [TexturePacker](https://www.codeandweb.com/texturepacker) | the original program. It can also make the sheet from the command line |

## Documentation

- [TexturePacker: user interface](https://www.codeandweb.com/texturepacker/documentation/user-interface-overview): saving a project and using it from the command line
- [TrID: Clarion Topspeed Data file](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/t/tps.trid.xml): the other format with this extension

## Samples

- [sprites.tps](https://github.com/CodeAndWeb/spritekit-objc-sprite-sheet-example/blob/17468876fa75f6bf94f2f52b9a795ab6dc639f87/TexturePacker-SpriteKit/sprites.tps) (7,896 bytes), from an example of the maker, with its pictures in the folder `sprites`
- [texturepacker.tps](https://github.com/samowitsch/cangaja/blob/ef96279fbba230b8f625c66f9f797f79c0d53244/demo/media/img/texturepacker.tps) (5,996 bytes), format 1, for a JavaScript game library
- [main_sprite_sheet.tps](https://github.com/cubiclesoft/js-fileexplorer/blob/b81b0ca131abd50243ca85054af070a35293e346/artwork/main_sprite_sheet.tps) (11,550 bytes), format 4

## Original software

- [TexturePacker](https://www.codeandweb.com/texturepacker), CodeAndWeb

## Related formats

None known.

## Technical specification

No description by the maker was found. This was read from three files.

Each setting is an element `key` with its name, followed by an element with the value. The value is `int`, `uint`, `double`, `string`, `filename`, `true` or `false`, a `QSize` with `width` and `height`, an `enum`, or a `struct`, `map` or `array` with further values. An `enum` and a `struct` name their type:

```
<key>textureFormat</key>
<enum type="SettingsBase::TextureFormat">png</enum>
```

| Key | Meaning |
|---|---|
| `texturePackerVersion` | version of the program; missing in the file of format 1 |
| `dataFormat` | kind of description to write, such as `json-array`, `spritekit` or `css-simple` |
| `dataFileNames` | names of the descriptions to write |
| `textureFileName`, `textureFormat` | name and kind of the sheet, such as `png` |
| `outputFormat` | layout of the pixels, such as `RGBA8888` |
| `maxTextureSize`, `fixedTextureSize` | size of the sheet |
| `algorithmSettings` | how the pictures are packed, `MaxRects` or `Basic` in the files |
| `allowRotation` | whether pictures may be turned |
| `globalSpriteSettings` | scale, trimming and pivot point of the pictures |
| `fileList` | the single pictures or their folders |

The project holds no pictures, only their names, relative to the project file.

## Open questions and notes

None recorded yet.

## Sources

- Date, and the file of format 1: [texturepacker.tps](https://github.com/samowitsch/cangaja/blob/ef96279fbba230b8f625c66f9f797f79c0d53244/demo/media/img/texturepacker.tps)
- Files of format 3 and 4: [sprites.tps](https://github.com/CodeAndWeb/spritekit-objc-sprite-sheet-example/blob/17468876fa75f6bf94f2f52b9a795ab6dc639f87/TexturePacker-SpriteKit/sprites.tps), [main_sprite_sheet.tps](https://github.com/cubiclesoft/js-fileexplorer/blob/b81b0ca131abd50243ca85054af070a35293e346/artwork/main_sprite_sheet.tps)
- [TexturePacker: user interface](https://www.codeandweb.com/texturepacker/documentation/user-interface-overview)
- [TrID: Clarion Topspeed Data file](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/t/tps.trid.xml)
