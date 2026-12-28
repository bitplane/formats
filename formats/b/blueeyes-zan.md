---
id: blueeyes-zan
name: "BlueEyes ZAN animation"
also_known_as: ["ZAN"]
kinds: ["animation", "document, catalogue or container"]
extensions: ["zan"]
mime_types: []
platforms: ["Symbian"]
developers: ["Gnese"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples"]
---

# BlueEyes ZAN animation

A simple animation for BlueEyes, an image viewer for Symbian phones. It is a ZIP file with numbered JPEG pictures. The author made it to play short animations with many colours quickly.

## How to recognise it

The file starts like every ZIP file, with `PK`. Inside are pictures with names such as `image1.jpg` or `image001.jpg`. The extension is `.zan`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [BlueEyes 1.21](http://gnese.free.fr/SymbianProjects/BlueEyes/) | the viewer itself, for Symbian phones |
| any program for ZIP files | gives the single pictures |

## Documentation

- [Gnese: BlueEyes](http://gnese.free.fr/SymbianProjects/BlueEyes/): describes the format in full

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From the author's page. The pictures are numbered from 1, with or without zeros in front. They should be stored without packing, as JPEG files are packed already. Three empty text files can change how the animation plays:

| File | Meaning |
|---|---|
| `Duplicate.txt` | shows the first and the last picture twice |
| `Reverse.txt` | plays forwards and then backwards, instead of starting again |
| `UseLowColors.txt` | shows 256 colours, to use less memory |

## Open questions and notes

The program was not opened for this page.

## Sources

- Date: no source
- [Gnese: BlueEyes](http://gnese.free.fr/SymbianProjects/BlueEyes/)
