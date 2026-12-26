---
id: winamp-2-skin
name: "Winamp 2 skin"
also_known_as: ["Winamp classic skin", "WSZ"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["wsz", "zip"]
mime_types: []
platforms: ["Windows"]
developers: ["Nullsoft"]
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
needs: ["date", "samples", "official document"]
---

# Winamp 2 skin

The look of the music player Winamp 2: a ZIP file with BMP pictures under fixed names. The player cuts buttons, digits and frames from fixed places in them.

## How to recognise it

A ZIP file (`PK`) with a `MAIN.BMP` in it. The extension `.wsz` is only another name for `.zip`.

## Versions and variants

- A skin needn't have all files. For a missing one the default skin is used
- Winamp 3 and 5 have another kind of skin, see [Winamp modern skin (WAL)](../w/winamp-modern-skin.md)

## What opens it

| Program | What it does |
|---|---|
| - [Webamp](https://github.com/captbaritone/webamp) | shows skins in the browser |
| - Winamp | the program they are made for |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Webamp, [skinSprites.ts](https://github.com/captbaritone/webamp/blob/934e9c3b7ddc22a8c250bd942bbadc7068f84c6e/packages/webamp/js/skinSprites.ts), [skinParser.js](https://github.com/captbaritone/webamp/blob/934e9c3b7ddc22a8c250bd942bbadc7068f84c6e/packages/webamp/js/skinParser.js), [skinParserUtils.ts](https://github.com/captbaritone/webamp/blob/934e9c3b7ddc22a8c250bd942bbadc7068f84c6e/packages/webamp/js/skinParserUtils.ts) and [regionParser.ts](https://github.com/captbaritone/webamp/blob/934e9c3b7ddc22a8c250bd942bbadc7068f84c6e/packages/webamp/js/regionParser.ts): code of the reader
- walkit, [info.rs](https://github.com/mattijsf/walkit/blob/9d67e806067c74942bd4878af400f890e7817c67/crates/walkit/src/info.rs): list of the files in another reader
- [REGION.TXT](https://github.com/captbaritone/webamp/blob/934e9c3b7ddc22a8c250bd942bbadc7068f84c6e/packages/webamp/assets/skins/base-2.91/REGION.TXT) and [VISCOLOR.TXT](https://github.com/captbaritone/webamp/blob/934e9c3b7ddc22a8c250bd942bbadc7068f84c6e/packages/webamp/assets/skins/base-2.91/VISCOLOR.TXT) of the default skin, with explanations by skin makers

## Samples

None recorded yet.

## Original software

- Winamp by Nullsoft

## Related formats

- [BMP](../b/bmp.md)
- [CUR](../c/cur.md) and [Windows Animated Cursor](../w/windows-animated-cursor.md), for the mouse pointers
- [BSPlayer skin](../b/bsplayer-skin.md) and [Windows Media Player skin](../w/windows-media-player-skin.md), built in the same way

## Technical specification

Big and small letters in file names don't matter, the files may lie in a folder, and of several files with one name the last counts.

**Pictures** (places as x, y, width, height):

| File | Content |
| --- | --- |
| `MAIN.BMP` | background of the main window, 275 × 116 |
| `TITLEBAR.BMP` | title bar 27, 0, 275, 14 (active) and 27, 15 (not active); of the small window 27, 29 and 27, 42; buttons of 9 × 9 at the left |
| `CBUTTONS.BMP` | back, play, pause, stop, next: 23 × 18 each at x = 0, 23, 46, 69, 92, pressed at y = 18; open 114, 0, 22, 16, pressed at y = 16 |
| `SHUFREP.BMP` | repeat 0, 0, 28, 15 and shuffle 28, 0, 47, 15; below each at y = 15 pressed, 30 switched on, 45 both; buttons of equalizer and list from y = 61 |
| `POSBAR.BMP` | bar 0, 0, 248, 10; handle 248, 0, 29, 10, pressed at x = 278 |
| `VOLUME.BMP` | backgrounds for the positions of the handle, 68 wide and 420 high together; handle 15, 422, 14, 11, pressed at x = 0 |
| `BALANCE.BMP` | the same for the balance, 38 wide from x = 9. |
| `MONOSTER.BMP` | stereo 0, 0, 29, 12 and mono 29, 0, 27, 12, switched off at y = 12 |
| `NUMBERS.BMP` | digits 0 to 9, 9 × 13 each. The minus sign is cut from the digit 2: 20, 6, 5, 1 |
| `NUMS_EX.BMP` | digits as before, then an empty place at x = 90 and the minus sign at x = 99, 9 × 13 |
| `PLAYPAUS.BMP` | signs for playing, pause and stop, 9 × 9 at x = 0, 9, 18 |
| `TEXT.BMP` | letters of 5 × 6, see below |
| `EQMAIN.BMP` | equalizer: background 0, 0, 275, 116; title bar at y = 134 (active) and 149; sliders 13, 164, 209, 129; graph 0, 294, 113, 19, and its line colours in the column x = 115 |
| `EQ_EX.BMP` | small window of the equalizer: 275 × 14 at y = 0 (active) and 15 |
| `PLEDIT.BMP` | frame and buttons of the list: top row at y = 0 (active) and 21, height 20; sides at y = 42; bottom at y = 72, height 38; menus from y = 111 |
| `GEN.BMP` | frame of further windows; two rows of letters A to Z of different width at y = 88 and 96, 7 high. The colour at x = 0 of the row separates the letters |
| `GENEX.BMP` | buttons and scroll bars of further windows; colours for lists in row 0 at x = 48, 50, 52 and so on up to 90 |

**Letters in `TEXT.BMP`:** row 0 has a to z, then `"` and `@`, and the space at place 30. Row 1 has 0 to 9, then `… . : ( ) - ' ! _ + \ / [ ] ^ & % , = $ #`. Row 2 has `Å Ö Ä ? *`. Place p of row r is at x = 5p, y = 6r. There are no small letters.

**`VISCOLOR.TXT`:** 24 lines with red, green and blue as decimal numbers, separated by commas. What follows `//` is a remark.

| Line | Used for |
| --- | --- |
| 0 | background |
| 1 | dots of the background |
| 2 to 17 | bars of the spectrum, from top to bottom |
| 18 to 22 | line of the oscilloscope |
| 23 | dots at the peak of the bars |

**`PLEDIT.TXT`:** an INI file with the section `[Text]` and the colours `Normal`, `Current`, `NormalBG`, `SelectedBG`, `mbFG` and `mbBG` as `#RRGGBB`. The `#` may be missing, and what comes after the sixth digit is ignored.

**`REGION.TXT`:** an INI file with the visible parts of the windows. The sections are `[Normal]`, `[WindowShade]` and `[Equalizer]`. `NumPoints` lists the number of corners of each polygon, `PointList` all corners as x, y, separated by commas or spaces. Only what lies in a polygon is drawn.

**Mouse pointers:** `.CUR` files such as `NORMAL.CUR`, `CLOSE.CUR`, `TITLEBAR.CUR`, `POSBAR.CUR`, `VOLBAL.CUR`, for the list with P and for the equalizer with EQ in front. An animated pointer (RIFF) also has the extension `.cur`.

## Open questions and notes

- The section names `[WindowShade]` and `[Equalizer]` come from the remarks in the default skin.
- A second reader, walkit, uses `VOLUME.BMP` if there is no `BALANCE.BMP`, and `NUMBERS.BMP` if there is no `NUMS_EX.BMP`. Only its list of files was compared here.
- Newer players and Webamp also take PNG files in place of the BMP files.

## Sources

- Date: no source
- [skinSprites.ts](https://github.com/captbaritone/webamp/blob/934e9c3b7ddc22a8c250bd942bbadc7068f84c6e/packages/webamp/js/skinSprites.ts)
- [skinParser.js](https://github.com/captbaritone/webamp/blob/934e9c3b7ddc22a8c250bd942bbadc7068f84c6e/packages/webamp/js/skinParser.js)
- [skinParserUtils.ts](https://github.com/captbaritone/webamp/blob/934e9c3b7ddc22a8c250bd942bbadc7068f84c6e/packages/webamp/js/skinParserUtils.ts)
- [regionParser.ts](https://github.com/captbaritone/webamp/blob/934e9c3b7ddc22a8c250bd942bbadc7068f84c6e/packages/webamp/js/regionParser.ts)
- [info.rs](https://github.com/mattijsf/walkit/blob/9d67e806067c74942bd4878af400f890e7817c67/crates/walkit/src/info.rs)
- [REGION.TXT](https://github.com/captbaritone/webamp/blob/934e9c3b7ddc22a8c250bd942bbadc7068f84c6e/packages/webamp/assets/skins/base-2.91/REGION.TXT)
- [VISCOLOR.TXT](https://github.com/captbaritone/webamp/blob/934e9c3b7ddc22a8c250bd942bbadc7068f84c6e/packages/webamp/assets/skins/base-2.91/VISCOLOR.TXT)
