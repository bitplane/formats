---
id: sprite-artist-sprite
name: "Sprite Artist sprite"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["spr"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Oleg Alekseev"]
first_released: "<=1999"
date_basis: "sourced limit: the maker's page of January 1999"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["spriteArtistSprite"]
opened_by: "original software"
status: researched
needs: ["date", "versions", "specification", "samples", "original software", "reverse engineering", "documentation"]
---

# Sprite Artist sprite

A sprite file from Sprite Artist, a shareware program by Oleg Alekseev for drawing and animating sprites. It runs on DOS and Windows, on a 386 with 4 MB and a VESA screen. Only TrID knows the format.

## How to recognise it

Files start with `FF 43 44 46 0D 0A 1A`, which has the letters `CDF`. `RPS` is at 9.

## Versions and variants

Not known.

## What opens it

Sprite Artist itself. No open reader for the full picture was found.

## Documentation

No description of the file was found.

- [Home page of Sprite Artist](https://web.archive.org/web/19990129043355/http://www.kis.ru:80/~oa/) (January 1999), in the web archive

## Samples

- TrID's definition was made from 5 files

## Original software

- The [home page of Sprite Artist](https://web.archive.org/web/19990129043355/http://www.kis.ru:80/~oa/) offers version 1.51 as `spart151.zip`, which can also save a picture as source code in C, and version 1.50 as `spart150.zip`. The web archive has the page but not the two files, and no other copy was found

## Related formats

None known.

## Technical specification

Not written yet.

## Open questions and notes

- begins FF "CDF" and has "RPS" at byte 9
- TrID writes the author's name Alexeev, his own page Alekseev

## Sources

- Date: [home page of Sprite Artist](https://web.archive.org/web/19990129043355/http://www.kis.ru:80/~oa/)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Sprite Artist Sprite)
