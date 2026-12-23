---
id: word-for-dos-screen-capture
name: "Word for DOS screen capture"
also_known_as: ["MWG"]
kinds: ["raster"]
extensions: ["scr"]
mime_types: []
platforms: ["DOS"]
developers: ["Microsoft"]
first_released: "1989"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Word for DOS screen capture"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["wordForDOSScreenCapture"]
opened_by: "open tool"
status: researched
needs: ["date", "versions"]
---

# Word for DOS screen capture

Pictures of the screen, saved by CAPTURE, a small program that came with some versions of Microsoft Word for DOS. The file is almost a [PCX](../p/pcx.md) picture.

## How to recognise it

Files start with `CD`, where PCX has `0A`. The next byte is the version, as in PCX, and the third is `01`. TrID looks for `CD 05 01 01 00 00 00 00`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | reads it as a PCX file with these differences |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [A description of SCR format](https://www.daubnet.com/en/file-format-scr)

## Samples

- [2927.ZIP](http://cd.textfiles.com/libris/GRAPHICS/CLIP_ART/2927.ZIP) → ... → *.MWG
- [dexvert samples: wordForDOSScreenCapture](https://sembiance.com/fileFormatSamples/image/wordForDOSScreenCapture/)

## Original software

None recorded yet.

## Related formats

- [PCX](../p/pcx.md): the format it is taken from

## Technical specification

From the description by Daubnet. The file is a PCX file with three differences: the first byte is `CD`; the data is always packed; and a line can have an odd number of bytes, because nothing is added to fill it up.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Word_for_DOS_screen_capture>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Word_for_DOS_screen_capture), CC0
- [deark: `modules/pcx.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/pcx.c)
- [Daubnet: SCR file format](https://www.daubnet.com/en/file-format-scr)
