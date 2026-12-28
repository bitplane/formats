---
id: track-attack-bitmaps
name: "Track Attack bitmaps"
also_known_as: ["3D ENGINE RLE BITMAPS", "3D ENGINE RAW BITMAPS"]
kinds: ["game graphics, sprite or bitmap font", "animation"]
extensions: ["rle", "raw"]
mime_types: []
platforms: ["DOS"]
developers: ["Arc Developments"]
first_released: "1996"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["reverse engineering"]
---

# Track Attack bitmaps

Pictures and series of pictures in Track Attack, a racing game for DOS. They come packed (`.rle`) and unpacked (`.raw`), each with a heading in plain text.

## How to recognise it

By the first words:

- Packed pictures start with `3D ENGINE RLE BITMAPS`
- Unpacked pictures start with `3D ENGINE RAW BITMAPS`
- The packed picture of the inside of the car starts with `RAMRACER COMPRESSED COCKPIT`

## Versions and variants

The three kinds above. The game also has files for its tracks, which start with `RAMRACER GAME DATA FILE` and end in `.dat`.

## What opens it

| Program | What it does |
|---|---|
| Track Attack (DOS) | the game itself |

No program that opens or converts these files was found.

## Documentation

No description of the bytes was found. The headings are known from TrID, a program that tells types of files apart.

- TrID's definitions of [the packed pictures](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/r/rle-rr.trid.xml) (made from 14 files), [the unpacked pictures](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/r/raw-rr.trid.xml) (29 files), [the inside of the car](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/r/rle-cockpit-rr.trid.xml) (3 files) and [the tracks](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/d/dat-rr.trid.xml) (39 files)

## Samples

- [Demo of the game](https://archive.org/details/TrackAttack_1020): 33 `.RLE` and `.RAW` files in the folders `DATA/BACKDROP`, `DATA/CARS/ANIM` and `DATA/OBJECTS/POWERS` of `TRAKATAC.zip`
- [The full game](https://archive.org/details/msdos_Track_Attack_1996) has more, among them the insides of the cars `BUGGY1.RLE`, `MUSTANG.RLE` and `VETTE.RLE`

Only the lists of files were read.

## Original software

- [The full game](https://archive.org/details/msdos_Track_Attack_1996), 1996, for DOS
- [Track Attack at the DOS Games Archive](https://www.dosgamesarchive.com/download/track-attack), for DOS. It was not downloaded for this page
- [Quick reference card](https://archive.org/details/track-attack-quick-reference-card) of the game (1996)

## Related formats

None known.

## Technical specification

The files begin with lines of text. What is on the lines is only known in part:

| Kind | Lines |
|---|---|
| packed pictures | `3D ENGINE RLE BITMAPS`, a line of 21 dashes, `Frames:` with a number, ` Size:` at offset 52 |
| unpacked pictures | `3D ENGINE RAW BITMAPS`, a line of 21 dashes, `Frames:` with a number |
| inside of the car | `RAMRACER COMPRESSED COCKPIT`, a line of 27 dashes, `Size     :`, then `RLE bytes:` at offset 74 |

In the third kind a line end and the byte `1A` stand at offset 89. In DOS this byte marks the end of a text, so the picture probably begins after it. The name RLE says that runs of the same colour are packed. How exactly isn't described.

## Open questions and notes

- Look at the files of the game. The headings give the sizes, so the packing should be easy to find

## Sources

- The date and the maker: [quick reference card](https://archive.org/details/track-attack-quick-reference-card)
- [the packed pictures](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/r/rle-rr.trid.xml)
- [the unpacked pictures](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/r/raw-rr.trid.xml)
- [the inside of the car](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/r/rle-cockpit-rr.trid.xml)
- [the tracks](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/d/dat-rr.trid.xml)
