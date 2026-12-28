---
id: collagemaker
name: "CollageMaker collage (CLG)"
also_known_as: ["CLG", "Collage Maker project", "Collage Maker document"]
kinds: ["document, catalogue or container"]
extensions: ["clg"]
mime_types: []
platforms: ["Windows"]
developers: ["Galleria Software"]
first_released: "<=2004"
date_basis: "sourced limit: the date of the program's entry at a download site"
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

# CollageMaker collage (CLG)

A photo collage from CollageMaker, with masks, borders, shadows, text and clip art. The finished picture is saved separately as JPEG, GIF or bitmap.

## How to recognise it

The text ` Ver ` stands near the start of the file. TrID, a program that guesses formats from first bytes, has these marks from four files:

| Offset | Bytes | Meaning |
|---|---|---|
| 29 | `00 56 65 72 20` | a zero byte and `Ver ` |
| 35 | `2E` | a full stop, probably inside the version number |
| 973 | `3A 5C` | `:\`, part of a file name with its drive |

## Versions and variants

Version 3 of the program opens files of version 2, by the maker's [support page](https://galleriasoftware.com/support/). What differs inside isn't described.

## What opens it

| Program | What it does |
|---|---|
| CollageMaker (Windows) | the program itself |

The program was not run for this page.

## Documentation

No description of the bytes was found.

- [Galleria Software: support](https://galleriasoftware.com/support/): what the file holds and where it is kept
- [CollageMaker](https://web.archive.org/web/20041215014059/http://galleriasoftware.com:80/collagemaker/collinfo.htm), the maker's page of December 2004
- [TrID: Collage Maker document](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/c/clg.trid.xml), the signature

## Samples

None recorded yet.

## Original software

- [CollageMaker 2](https://archive.org/details/tucows_317395_CollageMaker) (2004) for Windows. The package was not unpacked for this page.

## Related formats

None known.

## Technical specification

The file holds the settings of the collage and the paths of the photos, stamps and textures, but not the pictures. The maker warns that it can't be loaded on another computer alone: the folder `data` has to be copied too. Both are in the folder `Collage Maker Projects` of the user's documents.

Of the bytes only the marks above are known. TrID also found the words `MASKS`, `TEXTURES` and `.JPG` in the files. So the collage names its pictures by their place on the disk, at least in part.

## Open questions and notes

- Text positions, sizes and the order of the layers must be in the rest of the file. A collage with one picture and one line of text would help

## Sources

- The date: [CollageMaker](https://archive.org/details/tucows_317395_CollageMaker)
- [CollageMaker](https://web.archive.org/web/20041215014059/http://galleriasoftware.com:80/collagemaker/collinfo.htm)
- [Galleria Software: support](https://galleriasoftware.com/support/)
- [TrID: Collage Maker document](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/c/clg.trid.xml)
