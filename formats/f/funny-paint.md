---
id: funny-paint
name: "Funny Paint"
also_known_as: []
kinds: ["raster"]
extensions: ["fun"]
mime_types: []
platforms: ["Atari Falcon"]
developers: []
first_released: "~1993"
date_basis: "estimate: without a source"
registry_ids:
  just_solve: "Funny Paint"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["funnyPaint"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Funny Paint

Funny Paint is a paint program for the Atari Falcon. Pictures can have any size, from 2 colours to 65,536, and can be animated.

## How to recognise it

Extension `.fun`. Files begin with `00 0A CF E2`. [Funpaint](../f/funpaint.md) for the Commodore 64 also uses `.fun`.

Names other tools give it: `Funny Paint`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: 1, 2, 4, 8 and 16 bits per pixel; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Funny Paint file format](https://temlib.org/AtariForumWiki/index.php/Funny_Paint_file_format), Atari Forum Wiki
- [FunnyPaint](https://www.atari-forum.com/viewtopic.php?t=31171), a forum discussion (the forum blocks automated requests, so this was not opened again)

## Samples

- [dexvert samples: funnyPaint](https://sembiance.com/fileFormatSamples/image/funnyPaint/)
- In the first item below, folder `extra/grafik/funpaint`: `terasse.fun` (153,611 bytes) and `test.fun` (567,436 bytes), November 1997

## Original software

- [The Very Best of Atari Inside, volume 2](https://archive.org/details/TheVeryBestOfAtariInsideVol2), disc of 1997: the program with its help, `funpaint.prg`, in the folder `extra/grafik/funpaint`
- [ST-Computer CD 1/1999](https://archive.org/details/stc-cd-01-1999): a demo, `FUNPAINT.PRG`, in the folder `DEMOS/FUNPAINT`
- [Funny Paint at AtariUpToDate](https://atariuptodate.de/en/4689/funny-paint): version 1.9, the forerunner of FunMedia

Neither was opened for this page.

## Related formats

None recorded yet.

## Technical specification

What the ArchiveTeam wiki says:

### Format

From the Atari Forum Wiki page (see Links)

```
Funny Paint    *.FUN

Supports animation and image data is never compressed.

1 long      file id [0x000ACFE2]
1 word      image width in pixels
1 word      image height in pixels
1 word      planes [1, 2, 4, 8, 16]
1 word      number of frames [1 = single image]
1 byte      ? [usually 0]
--------
13 bytes    total for header

??          image data:
  1 to 8 planes: standard Atari interleaved bitmap
  16 planes: Falcon high-color, word RRRRRGGGGGGBBBBB
  This section is repeated for each frame

1 long      total colors - 1
1 long      ? (varies)
1 long      ? (varies)

??          palette data:
  The palette is stored in VDI format (0-1000) in VDI order
  3 words per entry for R, G, and B
  1 plane palette should be ignored, seems to contain bogus values
  16 planes will have a palette (predefined pens, should be ignored)
```

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Funny_Paint), CC0
- [recoil: `recoil.fu` line 14919](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14919)
- [Atari Forum Wiki: Funny Paint file format](https://temlib.org/AtariForumWiki/index.php/Funny_Paint_file_format)
