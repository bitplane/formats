---
id: extra-for-windows-snapshot
name: "Extra! for Windows snapshot"
also_known_as: ["PSS", "PSA", "Photo album"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["pss", "psa"]
mime_types: []
platforms: ["Windows"]
developers: ["Attachmate"]
first_released: "<=1990"
date_basis: "sourced limit: the year of the demonstration disk"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "reverse engineering"]
---

# Extra! for Windows snapshot

Pictures of the screen of a large computer, taken with Extra! for Windows. This program let a PC work as a terminal. An album lists the pictures and can show them one after the other.

## How to recognise it

- A picture (`.pss`) starts with the bytes `40 00 01 01` and the letters `DFp2`
- An album (`.psa`) is a text that starts with `[PhotoAlbum]` and the line `Version=1.00`

## Versions and variants

Only version 1.00 of the album is known.

## What opens it

| Program | What it does |
|---|---|
| Extra! for Windows | the program itself |

The program was not run for this page.

## Documentation

No description was found.

- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/pss-extra.trid.xml) of the pictures, made from 11 files
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/psa-extra.trid.xml) of the albums, made from 3 files

## Samples

None recorded yet.

## Original software

- [Demonstration disk of Extra!](https://archive.org/details/EXTRADEM) (1990). Whether it can take such pictures isn't known. It was not unpacked for this page

## Related formats

None known.

## Technical specification

**Album.** A text file in the usual form of Windows:

```
[PhotoAlbum]
Version=1.00

[SnapShots]
FILE1=
```

After `FILE1=` comes the name of the first picture. The words `HOSTSESSION`, `HOSTTYPE`, `SLIDESHOW` and `PAUSEVALUE` are in all three files that TrID's definition was made from.

**Picture.** Only the eight bytes at the start are known.

## Open questions and notes

- See whether a picture holds dots or the letters of the screen

## Sources

- The date: [demonstration disk](https://archive.org/details/EXTRADEM)
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/pss-extra.trid.xml)
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/psa-extra.trid.xml)
