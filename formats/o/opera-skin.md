---
id: opera-skin
name: "Opera Skin"
also_known_as: ["Opera browser skin"]
kinds: ["raster", "icon or cursor", "document, catalogue or container"]
extensions: ["zip"]
mime_types: []
platforms: ["Windows", "Linux", "macOS"]
developers: ["Opera Software"]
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
needs: ["date"]
---

# Opera Skin

A skin for older versions of the web browser Opera: a ZIP archive with a settings file and the pictures of all buttons, frames and backgrounds.

## How to recognise it

A ZIP archive with a file `skin.ini` at the top level. Its first section is `[Info]`, usually.

## Versions and variants

- `Version=2` up to Opera 9.2, `Version=3` from Opera 9.5 on. The number is that of the settings file.
- A native skin has `Native Skin = 1` in the section `[Options]`. The values `Windows`, `Mac` and `Qt` also exist, but work only on their own system. The browser then draws most parts in the style of the system.
- From Opera 12 on there is a simpler kind of theme, which these articles don't describe.

## What opens it

| Program | What it does |
|---|---|
| Opera, 9.5 and others | uses them. The articles describe version 9.5 |
| Any ZIP program | unpacks them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Opera Skinning, part 1](https://github.com/operasoftware/devopera-static-backup/blob/869f534aded1bade5d626af152c6aac36b4e8553/http/dev.opera.com/articles/view/opera-skinning-part-1-introduction/index.html) and [part 3, the settings](https://github.com/operasoftware/devopera-static-backup/blob/869f534aded1bade5d626af152c6aac36b4e8553/http/dev.opera.com/articles/view/opera-skinning-part-3-skin-ini-explaine/index.html), articles on the maker's site for developers. Part 4 lists all elements; it wasn't read for this page.

## Samples

- [`new_skin.zip`](https://github.com/operasoftware/devopera-static-backup/blob/869f534aded1bade5d626af152c6aac36b4e8553/http/devfiles.myopera.com/articles/342/new_skin.zip) (418,921 bytes), the example of Opera's article [Getting started with Opera skinning](https://github.com/operasoftware/devopera-static-backup/blob/869f534aded1bade5d626af152c6aac36b4e8553/http/dev.opera.com/articles/view/getting-started-with-opera-skinning/index.html)

## Original software

- Opera 9: [installer](https://archive.org/details/opera-setup-9), [beta version](https://archive.org/details/opera-9-beta-eng-setup) and [a copy for the Macintosh](https://archive.org/details/Opera-9)

## Related formats

None known.

## Technical specification

The pictures are PNG, JPEG, BMP or GIF files, in folders of any name. Moving pictures can be GIF or APNG.

`skin.ini` is a text file. `[Info]` gives name, author and version, `[Options]` general settings. Each other section describes one part of the browser and names its pictures. The sections `[Images]` and `[Boxes]` do that in one line for each part.

| `Type` | How the pictures fill the space |
|---|---|
| `Image` | one picture |
| `Box` | four corners, four sides, and a middle that is repeated |
| `BoxTile` | as `Box`, but the sides are repeated as well |
| `BoxTileHorizontal`, `BoxTileVertical` | the sides are repeated in one direction only |
| `BoxStretch` | one picture, whose middle is stretched. `StretchBorder` says how wide the edge is. From Opera 9.5 on |

The pictures of a box are named `Corner Topleft`, `Tile Left`, `Tile Center` and so on.

If a skin lacks a part, the browser takes it from its standard skin.

## Open questions and notes

- The browser loads each picture once and keeps the settings of its first use, so a picture with two settings needs two copies.

## Sources

- Date: no source
- [Opera Skinning part 1](https://github.com/operasoftware/devopera-static-backup/blob/869f534aded1bade5d626af152c6aac36b4e8553/http/dev.opera.com/articles/view/opera-skinning-part-1-introduction/index.html)
- [Opera Skinning part 3](https://github.com/operasoftware/devopera-static-backup/blob/869f534aded1bade5d626af152c6aac36b4e8553/http/dev.opera.com/articles/view/opera-skinning-part-3-skin-ini-explaine/index.html)
