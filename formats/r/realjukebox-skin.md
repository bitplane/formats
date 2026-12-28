---
id: realjukebox-skin
name: "RealJukebox and RealOne Skin"
also_known_as: ["RealSystem skin", "rjs"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["rjs"]
mime_types: []
platforms: ["Windows"]
developers: ["RealNetworks"]
first_released: "<=2003"
date_basis: "sourced limit: the date of an article"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "documentation", "specification"]
---

# RealJukebox and RealOne Skin

A skin for the music players RealJukebox and RealOne. It is a ZIP archive with another extension that holds a settings file and pictures.

## How to recognise it

A ZIP archive with a file `skin.ini` and pictures such as `background.bmp` and `play.bmp`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| RealJukebox, RealOne | use them |
| Any ZIP program | unpacks them once the extension is changed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Creating Custom Skins for RealOne](https://www.streamingmedia.com/Articles/Editorial/Featured-Articles/Creating-Custom-Skins-For-RealOne-64519.aspx), an article of 2003, first part. The second part wasn't found.

## Samples

None recorded yet.

## Original software

- [RealJukebox Plus](https://archive.org/details/realnetworks-realjukebox-plus) (1999)
- [RealJukebox 2](https://archive.org/details/RealJukebox2) (2000)

None of them was opened for this page. No `.rjs` was seen in the lists of files.

## Related formats

None known.

## Technical specification

- The pictures are BMP or JPEG files with fixed names. Capital and small letters count as the same.
- The colour red 255, green 0, blue 255 is transparent, and clicks go through it.
- `skin.ini` gives the top left corner of each part.

| Picture | Frames of the same size |
|---|---|
| `background` | 1 |
| `play`, `stop`, `previous`, `next`, `exit`, `menu`, `fullmode` | 4: switched off, normal, pointer above, pressed |
| `VolTrack`, `PosTrack` | 3: switched off, empty, filled |
| `VolThumb`, `PosThumb` | 2: switched off, normal |

## Open questions and notes

- The lines of `skin.ini` are explained in the second part of the article.
- Still to find: full list of settings

## Sources

- [Creating Custom Skins for RealOne](https://www.streamingmedia.com/Articles/Editorial/Featured-Articles/Creating-Custom-Skins-For-RealOne-64519.aspx)
