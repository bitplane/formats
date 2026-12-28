---
id: doodle-atari
name: "Doodle (Atari)"
also_known_as: []
kinds: ["raster"]
extensions: ["doo"]
mime_types: []
platforms: ["Atari ST", "Atari STE"]
developers: []
first_released: "<=1991"
date_basis: "sourced limit: a list of ST picture formats of 18 November 1991; our estimate without a source: about 1985"
registry_ids:
  just_solve: "Doodle (Atari)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["doodleAtari"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# Doodle (Atari)

Black-and-white pictures of the whole screen of an Atari ST. They are thought to come from a paint program called Dr. Doodle ([ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Doodle_(Atari))).

## How to recognise it

Extension `.doo`. No signature; files are exactly 32,000 bytes long.

## Versions and variants

| Resolution | Colours | Source |
|---|---|---|
| 640 by 400 | 2 | the original kind |
| 640 by 200 | 4 | written by other programs |
| 320 by 200 | 16 | written by other programs |

All are 32,000 bytes, and nothing in the file tells them apart ([MultimediaWiki](https://wiki.multimedia.cx/index.php?title=Doodle)).

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture |
| abydosconvert | decodes the picture |
| RECOIL | decodes the picture: only 640 by 400 black and white |
| XnView | named in its format list, depth unknown |
| Konvertor, Tom's Editor, Tom's Viewer | listed by the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

A decoder in [bitplane/datatypes](https://github.com/bitplane/datatypes/blob/a9aebd50abb6149a4df771b0d15ed7701d3a28a6/formats/stscreen/decode.c), a set of picture readers for the Amiga, also reads the 640 by 400 kind only. Its repository has files for Claude (`CLAUDE.md`), and some commits are marked as written with it.

## Documentation

- [Doodle file format](https://temlib.org/AtariForumWiki/index.php/Doodle_file_format), in the Atari Forum wiki's [list of picture formats](https://temlib.org/AtariForumWiki/index.php/ST_Picture_Formats): the size, and that the format is for high resolution only.
- [Doodle in the MultimediaWiki](https://wiki.multimedia.cx/index.php?title=Doodle): the size, and that other programs also saved the two colour resolutions.
- [The Atari ST screen decoder of bitplane/datatypes](https://github.com/bitplane/datatypes/blob/a9aebd50abb6149a4df771b0d15ed7701d3a28a6/formats/stscreen/decode.c): reads the black and white kind.
- [ST picture formats](https://st-news.com/issues/st-news-volume-7-issue-3/ed-lit/st-picture-formats) by David Baggett, 1991, in ST News: names it for high resolution only

## Samples

#### High res
- [ELMRSESN.DOO](http://samples.libav.org/image-samples/atarist/doodle/ELMRSESN.DOO)
- [DLS_11.DOO](http://cd.textfiles.com/atarilibrary/atari_cd09/VOLLVERS/LICENSE/PR_PRESS/CLIPS/DLS_11.DOO), [DLS_12.DOO](http://cd.textfiles.com/atarilibrary/atari_cd09/VOLLVERS/LICENSE/PR_PRESS/CLIPS/DLS_12.DOO)
#### Medium res
- [MEDRES.DOO](http://samples.libav.org/image-samples/atarist/doodle/MEDRES.DOO)
- [diskedit.doo](http://cd.textfiles.com/crawlycrypt2/utility/disk/diskedit/diskedit.doo)
#### Low res
- [MAGICMTN.DOO](http://samples.libav.org/image-samples/atarist/doodle/MAGICMTN.DOO)
- [MEDUSABL.DOO](http://samples.libav.org/image-samples/atarist/doodle/MEDUSABL.DOO)
- [joust.doo](http://cd.textfiles.com/crawlycrypt2/games/joust/joust.doo)
- [dexvert samples: doodleAtari](https://sembiance.com/fileFormatSamples/image/doodleAtari/)

## Original software

No copy was found. The items of the Internet Archive were searched by title.

## Related formats

- [DEGAS image](../d/degas-image.md): the same kind of screen dump, with a header
- [Doodle! (C64)](../d/doodle-c64.md) is unrelated

## Technical specification

The file is a copy of the Atari ST's screen memory and nothing else: no header, no colours and no packing.

In the original kind a picture has 640 × 400 pixels and one bit for each. A row takes 80 bytes, the top row comes first, the highest bit of a byte is the pixel on the left, and a 1 is black.

The colour kinds also have 32,000 bytes, with rows of 160 bytes. The pixels are stored in groups of 16. At 320 × 200 a group takes four 2-byte words, at 640 × 200 two, each with one bit of the colour numbers, the lowest bit first. The colours themselves aren't in the file, and nothing in it tells which of the three kinds it is.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [ST picture formats](https://st-news.com/issues/st-news-volume-7-issue-3/ed-lit/st-picture-formats) by David Baggett, version of 18 November 1991, in ST News
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Doodle_(Atari)), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 219
- [dexvert: `src/format/image/doodleAtari.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/doodleAtari.js)
- [recoil: `recoil.fu` line 12455](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L12455)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 123
- [MultimediaWiki: Doodle](https://wiki.multimedia.cx/index.php?title=Doodle)
- [Doodle file format](https://temlib.org/AtariForumWiki/index.php/Doodle_file_format)
- [list of picture formats](https://temlib.org/AtariForumWiki/index.php/ST_Picture_Formats)
- [The Atari ST screen decoder of bitplane/datatypes](https://github.com/bitplane/datatypes/blob/a9aebd50abb6149a4df771b0d15ed7701d3a28a6/formats/stscreen/decode.c)
