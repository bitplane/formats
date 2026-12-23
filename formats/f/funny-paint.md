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
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Funny Paint"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["funnyPaint"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# Funny Paint

Funny Paint is a graphics program for the Atari line of computers.

## How to recognise it

Names other tools give it: `Funny Paint`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: 1 to 8 planes and true colour of any size |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)

## Documentation

### More links

- [FunnyPaint](https://www.atari-forum.com/viewtopic.php?t=31171)
- [Funny_Paint_file_format] Atari Forum Wiki page](https://temlib.org/AtariForumWiki/index.php/Funny_Paint_file_format] Atari Forum Wiki page)
  - [Funny_Paint_file_format (google cache)](http://webcache.googleusercontent.com/search?q=cache%3Ahttp%3A%2F%2Fwww.atari-wiki.com%2Findex.php%2FFunny_Paint_file_format&oq=cache%3Ahttp%3A%2F%2Fwww.atari-wiki.com%2Findex.php%2FFunny_Paint_file_format&aqs=chrome..69i57j69i58.1200j0j1&sourceid=chrome&ie=UTF-8)

## Samples

- [dexvert samples: funnyPaint](https://sembiance.com/fileFormatSamples/image/funnyPaint/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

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
