---
id: relic-wtp
name: "Relic WTP team colour texture"
also_known_as: ["Dawn of War team texture", "WTP"]
kinds: ["texture"]
extensions: ["wtp"]
mime_types: []
platforms: ["Windows"]
developers: ["Relic Entertainment"]
first_released: "2004"
date_basis: "sourced: the year of the game"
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

# Relic WTP team colour texture

Tells the game Warhammer 40,000: Dawn of War which parts of a model take the player's colours. It holds a normal picture of the model's skin and up to six grey pictures, one for each part that can be coloured, and says where the army's badge and banner go.

## How to recognise it

Begins with the text `Relic Chunky`, like many files by Relic. The first block inside is `FOLDTPAT`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [dow-explorer](https://github.com/svelle/dow-explorer/blob/f3b4f1a7bc9630c01ebfcfa07fb83f69eef5d1e3/js/wtp.js) | shows the layers in a web browser |
| [blender_dow](https://github.com/amorgun/blender_dow/blob/70ff745d98ace0d77b78c8f3ad1454507892a3cc/importer.py) | add-on for Blender; loads the layers with the model |

## Documentation

- [`wtp.js`](https://github.com/svelle/dow-explorer/blob/f3b4f1a7bc9630c01ebfcfa07fb83f69eef5d1e3/js/wtp.js), dow-explorer: reader for the layers
- [`importer.py`](https://github.com/amorgun/blender_dow/blob/70ff745d98ace0d77b78c8f3ad1454507892a3cc/importer.py), blender_dow: reads the layers, the badge and the banner
- [Files of Dawn of War](https://github.com/amorgun/dow_utils/blob/3ce2d2333f7409b7f75388ee86802dd5d4306c48/articles/files.md), dow_utils: what each kind of file in the game is for
- [WTP to TGA and back again](https://web.archive.org/web/20250506160414/https://skins.hiveworldterra.co.uk/Article/view_WTPToTGAAndBackAgain.html): on editing the files; not opened, since the site refuses automated readers
- [Tutorial on Relic's forum](https://web.archive.org/web/20080823223809/http://forums.relicnews.com/showthread.php?t=200026), not opened

## Samples

None recorded yet.

## Original software

- [Dawn of War: Winter Assault, demo](https://archive.org/details/DawnOfWarWinterAssault_201404) (Windows, 2005)

## Related formats

- [Relic RGT / RSH](../r/relic-rgt-rsh.md): the game's other textures, in the same kind of container

## Technical specification

From blender_dow and dow-explorer. Numbers have 4 bytes, low byte first. The blocks are built as on [Relic RGT / RSH](../r/relic-rgt-rsh.md). Inside `FOLDTPAT` are:

| Block | Contents |
|---|---|
| `DATAINFO` | width and height of the grey layers |
| `DATAPTLD` | number of the layer, length of the data, then one grey byte per pixel |
| `FOLDIMAG` | the normal picture, in the two blocks below |
| `DATAATTR` | kind of pixel, width, height, number of sizes |
| `DATADATA` | the pixels |
| `DATAPTBD` | place and size of the badge, four floating-point numbers; the badge is 64 × 64 |
| `DATAPTBN` | the same for the banner, 96 × 64 |

The layers are 0 primary, 1 secondary, 2 trim, 3 weapons, 4 eyes and 5 dirt. In `DATAATTR`, 0, 1 and 2 are plain pixels of 32 bits, 8 is DXT1, 10 is DXT3 and 11 is DXT5. The pictures are stored upside down.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Warhammer_40,000:_Dawn_of_War>
- [`wtp.js`](https://github.com/svelle/dow-explorer/blob/f3b4f1a7bc9630c01ebfcfa07fb83f69eef5d1e3/js/wtp.js)
- [`importer.py`](https://github.com/amorgun/blender_dow/blob/70ff745d98ace0d77b78c8f3ad1454507892a3cc/importer.py)
- [Files of Dawn of War](https://github.com/amorgun/dow_utils/blob/3ce2d2333f7409b7f75388ee86802dd5d4306c48/articles/files.md)
