---
id: kodi-tbn-thumbnail
name: "Kodi thumbnail (TBN)"
also_known_as: ["TBN"]
kinds: ["raster"]
extensions: ["tbn"]
mime_types: []
platforms: ["Xbox", "Windows", "Linux", "macOS"]
developers: ["XBMC project"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "documentation"]
---

# Kodi thumbnail (TBN)

The small picture that the media player XBMC, now Kodi, shows for a film, an actor or a folder. The ending tells the program what the picture is for.

## How to recognise it

Not known from the ending. `film.tbn` lies beside `film.avi`, and `folder.tbn` beside the folder `folder`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| XBMC, Kodi | shows the picture in its lists |

## Documentation

- [XBMC for Xbox, `FileItem.cpp`](https://github.com/antonic901/xbmc4xbox-redux/blob/d09fcc14ce56e6e2aedbe3b59f174f7782363742/xbmc/FileItem.cpp): how the name of the picture is made
- [XBMC 9.11 "Camelot"](https://github.com/xbmc/kodi-tv/blob/0b5d64fd6ef71065fee05124fca1074cd6e3673e/src/content/article/xbmc-911-camelot/index.md): pictures of actors as `.tbn` files in a folder `.actors`

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Kodi texture bundle (XBT)](../k/kodi-xbt.md): the pictures of a skin

## Technical specification

From the source of XBMC for Xbox. The ending of the film's name becomes `.tbn`. For a folder, `.tbn` is added to its name. Later versions look for names such as `film-poster` first, and call `.tbn` the old way.

## Open questions and notes

- The two sources do not say what kind of picture is inside.

## Sources

- Date: no source
- [XBMC for Xbox, `FileItem.cpp`](https://github.com/antonic901/xbmc4xbox-redux/blob/d09fcc14ce56e6e2aedbe3b59f174f7782363742/xbmc/FileItem.cpp)
- [XBMC 9.11 "Camelot"](https://github.com/xbmc/kodi-tv/blob/0b5d64fd6ef71065fee05124fca1074cd6e3673e/src/content/article/xbmc-911-camelot/index.md)
