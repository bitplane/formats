---
id: anime-4ever-slideshow
name: "Anime 4ever slideshow"
also_known_as: []
kinds: ["raster"]
extensions: ["a4r"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: ["Sente Software Group"]
first_released: "2000"
date_basis: "sourced"
registry_ids:
  just_solve: "Anime 4ever slideshow"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["a4r"]
opened_by: "open tool"
status: researched
needs: []
---

# Anime 4ever slideshow

The pictures of *Anime 4ever!!!*, a slideshow for Atari 8-bit computers by Sente Software Group. The format was made for that one program.

## How to recognise it

There is no signature. The extension is `.a4r`.

## Versions and variants

One version is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: packed 16-grey screen |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeA4r`

## Samples

- [dexvert samples: a4r](https://sembiance.com/fileFormatSamples/image/a4r/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source. The file is packed; it copies single bytes or repeats earlier parts. Unpacked, it is a piece of the computer's memory. The picture in it has 80 × 256 wide pixels in 16 shades of grey, 40 bytes per row, two pixels to a byte.

## Open questions and notes

None recorded yet.

## Sources

- Date: [pouët: Anime 4ever!!!](https://www.pouet.net/prod.php?which=71261) (released January 2000)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Anime_4ever_slideshow), CC0
- [recoil: `recoil.fu` line 16784](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L16784)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeA4r`
