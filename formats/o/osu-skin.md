---
id: osu-skin
name: "osu! skin"
also_known_as: ["osk"]
kinds: ["document, catalogue or container", "game graphics, sprite or bitmap font"]
extensions: ["osk", "ini"]
mime_types: []
platforms: ["osu!"]
developers: ["ppy"]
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
needs: ["first release", "samples"]
---

# osu! skin

The look of the rhythm game osu!: circles, sliders, cursor, digits, buttons and sounds. Players make and swap skins. A skin is a folder of PNG pictures and sound files with a text file, `skin.ini`. Packed for exchange it is a ZIP file with the ending `.osk`.

## How to recognise it

An ordinary ZIP archive with the ending `.osk`. Inside are `skin.ini` and pictures with fixed names, such as `hitcircle.png`, `cursor.png` and `default-0.png`.

`skin.ini` alone is recognised by section names such as `[General]`, `[Colours]`, `[Fonts]` and `[Mania]`.

## Versions and variants

- `Version` in `skin.ini` tells which rules of the game apply. It is a number, or the word `latest`, which stands for 2.7. A skin without this line counts as version 1.0.
- The new game, called lazer in its source, adds `skininfo.json` and one JSON file for each part of the screen that the player has arranged. Pictures and `skin.ini` stay as they were.

## What opens it

| Program | What it does |
|---|---|
| osu! | reads and writes |
| OsuSkinMixer (C#) | puts a new skin together from parts of others |
| skinIniParser (Python) | turns `skin.ini` into JSON |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [LegacySkinDecoder.cs](https://github.com/ppy/osu/blob/fbbb469a0f91864804a1bd2b1f39a03b020a8add/osu.Game/Skinning/LegacySkinDecoder.cs), [LegacyDecoder.cs](https://github.com/ppy/osu/blob/fbbb469a0f91864804a1bd2b1f39a03b020a8add/osu.Game/Beatmaps/Formats/LegacyDecoder.cs) and [LegacyManiaSkinDecoder.cs](https://github.com/ppy/osu/blob/fbbb469a0f91864804a1bd2b1f39a03b020a8add/osu.Game/Skinning/LegacyManiaSkinDecoder.cs) in the source of the game: the text file
- [LegacySkinExtensions.cs](https://github.com/ppy/osu/blob/fbbb469a0f91864804a1bd2b1f39a03b020a8add/osu.Game/Skinning/LegacySkinExtensions.cs) and [LegacySkin.cs](https://github.com/ppy/osu/blob/fbbb469a0f91864804a1bd2b1f39a03b020a8add/osu.Game/Skinning/LegacySkin.cs): how pictures are found
- [SkinOption.cs in OsuSkinMixer](https://github.com/rednir/OsuSkinMixer/blob/091fb50e91b89e2b28e45f3190b093192ba113ed/src/Models/SkinOptions/SkinOption.cs), a list of the names

The makers' own wiki also describes skins. It refuses automatic readers, so it was not opened for this page.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PNG](../p/png.md), the form of the pictures

## Technical specification

### Text file

`skin.ini` has sections in square brackets and lines of the form `key: value`. A line that starts with `//` is a comment.

| Section | Contents |
|---|---|
| `[General]` | `Name`, `Author`, `Version` and switches |
| `[Colours]` | `Combo1` to `Combo8` and other colours, as red, green and blue from 0 to 255 |
| `[Fonts]` | `HitCirclePrefix`, `ScorePrefix`, `ComboPrefix`: which pictures serve as digits; and how far digits overlap |
| `[CatchTheBeat]` | colours of one of the game's modes |
| `[Mania]` | may occur several times, once for each number of keys, which is given by `Keys` |

Without `Combo` lines the game uses the four colours 255,192,0, then 0,202,0, then 18,124,255, then 242,24,57.

A `[Mania]` section holds the widths of the columns (`ColumnWidth`), the spaces between them, the height at which notes are hit (`HitPosition`), names of pictures for keys and notes, and colours.

### Pictures

The game looks for `name@2x` first and draws that picture at half its size. If there is none it takes `name`.

| Name | Shows |
|---|---|
| `hitcircle`, `hitcircleoverlay`, `approachcircle` | the circle to hit |
| `default-0` to `default-9` | digits in the circle |
| `sliderb`, `sliderfollowcircle`, `reversearrow` | slider |
| `spinner-…` | spinner |
| `hit0`, `hit50`, `hit100`, `hit300` | result of a hit |
| `cursor`, `cursormiddle`, `cursortrail` | cursor |
| `score-0` to `score-9`, `score-comma`, `score-dot`, `score-percent`, `score-x` | digits of the score |
| `scorebar-bg`, `scorebar-colour` | life bar |
| `taiko-…`, `fruit-…`, `mania-…` | the other three modes of the game |

The words before the digits can be changed under `[Fonts]`.

A moving picture is a row of files `name-0`, `name-1` and so on. It ends at the first missing number. Most rows run at 60 pictures a second. For some rows the game asks for `AnimationFramerate`, which sets their speed. If it is missing, the whole of such a row takes one second.

Some pictures for the taiko mode are turned grey when loading and coloured by the game.

## Open questions and notes

- If a key occurs twice in `skin.ini`, OsuSkinMixer keeps the first value, the game the last.
- The example of skinIniParser also has comments that start with `;`. The game's own reader has no rule for them.

## Sources

- Date: no source
- [osu!: SkinConfiguration.cs](https://github.com/ppy/osu/blob/fbbb469a0f91864804a1bd2b1f39a03b020a8add/osu.Game/Skinning/SkinConfiguration.cs), [Skin.cs](https://github.com/ppy/osu/blob/fbbb469a0f91864804a1bd2b1f39a03b020a8add/osu.Game/Skinning/Skin.cs) and [SkinImporter.cs](https://github.com/ppy/osu/blob/fbbb469a0f91864804a1bd2b1f39a03b020a8add/osu.Game/Skinning/SkinImporter.cs)
- [osu!: LegacyTextureLoaderStore.cs, the grey taiko pictures](https://github.com/ppy/osu/blob/fbbb469a0f91864804a1bd2b1f39a03b020a8add/osu.Game/Skinning/LegacyTextureLoaderStore.cs)
- [osu!: ImportTask.cs, which opens the ZIP file](https://github.com/ppy/osu/blob/fbbb469a0f91864804a1bd2b1f39a03b020a8add/osu.Game/Database/ImportTask.cs)
- [OsuSkinMixer: OsuSkinIni.cs](https://github.com/rednir/OsuSkinMixer/blob/091fb50e91b89e2b28e45f3190b093192ba113ed/src/Models/Osu/OsuSkinIni.cs)
- [skinIniParser: skinini.py](https://github.com/IceDynamix/skinIniParser/blob/30922033d58f072989bf2ef2aecea52ac97aa33b/skinini.py) and [its example skin.ini](https://github.com/IceDynamix/skinIniParser/blob/30922033d58f072989bf2ef2aecea52ac97aa33b/skin.ini)
- [LegacySkinDecoder.cs](https://github.com/ppy/osu/blob/fbbb469a0f91864804a1bd2b1f39a03b020a8add/osu.Game/Skinning/LegacySkinDecoder.cs)
- [LegacyDecoder.cs](https://github.com/ppy/osu/blob/fbbb469a0f91864804a1bd2b1f39a03b020a8add/osu.Game/Beatmaps/Formats/LegacyDecoder.cs)
- [LegacyManiaSkinDecoder.cs](https://github.com/ppy/osu/blob/fbbb469a0f91864804a1bd2b1f39a03b020a8add/osu.Game/Skinning/LegacyManiaSkinDecoder.cs)
- [LegacySkinExtensions.cs](https://github.com/ppy/osu/blob/fbbb469a0f91864804a1bd2b1f39a03b020a8add/osu.Game/Skinning/LegacySkinExtensions.cs)
- [LegacySkin.cs](https://github.com/ppy/osu/blob/fbbb469a0f91864804a1bd2b1f39a03b020a8add/osu.Game/Skinning/LegacySkin.cs)
- [SkinOption.cs in OsuSkinMixer](https://github.com/rednir/OsuSkinMixer/blob/091fb50e91b89e2b28e45f3190b093192ba113ed/src/Models/SkinOptions/SkinOption.cs)
