---
id: jam-disney-s-aladdin
name: "JAM (Disney's Aladdin)"
also_known_as: []
kinds: ["raster"]
extensions: ["jam"]
mime_types: []
platforms: ["MS-DOS"]
developers: []
first_released: "<=1993"
date_basis: "sourced; the date archive.org gives a game that used it"
registry_ids:
  just_solve: "JAM (Disney's Aladdin)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["aladdinJAM"]
opened_by: "open tool"
status: researched
needs: []
---

# JAM (Disney's Aladdin)

.JAM is a 256-colour picture format from several DOS games of the early and mid 1990s: Disney's Aladdin (Virgin Interactive), International Sports Challenge (Empire Software) and Dino Jnr. in Canyon Capers (Villa Crespo Software). Who first made it isn't known.

## How to recognise it

Files start with ASCII "`XCOM`".

Names other tools give it: `JAM bitmap`.

## Versions and variants

Two layouts are known, told apart by a header field:

| Version | Date | What changed | Source |
|---|---|---|---|
| Layout 8 | not known | Pixels stored row by row | [ModdingWiki](https://moddingwiki.shikadi.net/wiki/JAM_Format) |
| Layout 9 | not known | Pixels stored column by column | [ModdingWiki](https://moddingwiki.shikadi.net/wiki/JAM_Format) |

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture: both layouts, and palettes of up to 256 colours |
| Example code on ModdingWiki (C#) | converts to PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ModdingWiki: JAM Format](https://moddingwiki.shikadi.net/wiki/JAM_Format)

### More links

- [ModdingWiki: Disney's Aladdin](https://moddingwiki.shikadi.net/wiki/Disney%27s_Aladdin)
- [Disney's Aladdin (Virgin Games video game)](https://en.wikipedia.org/wiki/Disney%27s_Aladdin_%28Virgin_Games_video_game%29)

## Samples

- [alademo.zip](http://cd.textfiles.com/cream10/cream10-01/games/alademo.zip) → *.JAM
- [Dino Jnr. in Canyon Capers](https://archive.org/details/msdos_Dino_Jnr._in_Canyon_Capers_1993) → *.JAM
- [dexvert samples: aladdinJAM](https://sembiance.com/fileFormatSamples/image/aladdinJAM/)

## Original software

None recorded yet.

## Related formats

- [JAM (compressed image)](../j/jam-compressed-image.md): a different format with the same extension

## Technical specification

Numbers are little-endian 16-bit.

| Offset | Field |
|---|---|
| 0 | `XCOM` |
| 4 | file length |
| 6 | width |
| 8 | height |
| 10 | layout: 8 rows, 9 columns |
| 12 | always 8, probably bits per pixel |
| 14 | palette length in bytes, normally 768 |
| 16 | palette, 6 bits per colour channel, then the compressed pixels |

The pixels are run-length coded. A byte below `40` hex repeats the next byte that many times plus one. From `40` to `7F` the low six bits and the following byte make a longer count. From `80` up, that many bytes minus `7F` are copied as they are. A zero byte ends the data, according to ModdingWiki; wuimg treats it as a run of one and stops when the picture is full.

## Open questions and notes

- ModdingWiki and wuimg differ on what a zero byte means.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/JAM_(Disney's_Aladdin)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/JAM_(Disney%27s_Aladdin)), CC0
- [wuimg: `src/lib/jam.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/jam.c)
- [ModdingWiki: JAM Format](https://moddingwiki.shikadi.net/wiki/JAM_Format)
- Date: [Dino Jnr. in Canyon Capers](https://archive.org/details/msdos_Dino_Jnr._in_Canyon_Capers_1993), dated 1993 by archive.org
