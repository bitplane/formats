---
id: mdp-firealpaca
name: "MDP (FireAlpaca)"
also_known_as: ["mdipack"]
kinds: ["raster"]
extensions: ["mdp"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: []
first_released: "2011"
date_basis: "sourced; first archived copy of the program's page"
registry_ids:
  just_solve: "MDP (FireAlpaca)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["versions"]
---

# MDP (FireAlpaca)

Layered pictures from FireAlpaca, a free paint program for Windows and Mac, and from the related Medibang Paint Pro and Jump Paint. The three share this format. What "MDP" stands for is not known.

## How to recognise it

Begins with `mdipack`. The extension is `.mdp`.

## Versions and variants

No list of versions of the format was found. FireAlpaca was online by November 2011. Medibang Paint Pro began as CloudAlpaca in 2014 and got its new name in 2015.

## What opens it

| Program | What it does |
|---|---|
| FireAlpaca, Medibang Paint Pro, Jump Paint | the original programs |
| [mdp2ora](https://github.com/weeb-poly/mdp2ora) (Python) | takes the layers out as pictures; unfinished |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from the makers.

- [mdp2ora](https://github.com/weeb-poly/mdp2ora): includes a formal description for Kaitai Struct
- [Notes on the layout](https://web.archive.org/web/20211228023818/https://um6ra1.blog.fc2.com/blog-entry-28.html) (archived copy, in Japanese), 2018

## Samples

- [yohaku_370x320.mdp](https://firealpaca.com/images/tips/lectures/yohaku_370x320.mdp), from the FireAlpaca website

## Original software

- [FireAlpaca](https://firealpaca.com/)
- [Medibang Paint](https://medibangpaint.com/en/)

## Related formats

None recorded yet.

## Technical specification

From the Japanese notes. The file has a signature, sizes, an XML text that describes the picture and its layers, and then the pixels. A small preview is one block packed with zlib. The layers are cut into tiles of 128×128 pixels, each packed on its own.

## Open questions and notes

- PGN makes FireAlpaca. How it is connected to Medibang was not found.
- A GIMP plug-in for the format, once at the same place as mdp2ora, is gone.

## Sources

- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MDP_(FireAlpaca)), CC0
- Date: [FireAlpaca, November 2011](https://web.archive.org/web/20111119195016/http://firealpaca.com/)
- <https://github.com/weeb-poly/mdp2ora>
- <https://web.archive.org/web/20211228023818/https://um6ra1.blog.fc2.com/blog-entry-28.html>
