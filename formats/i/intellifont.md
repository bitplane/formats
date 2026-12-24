---
id: intellifont
name: "Intellifont"
also_known_as: ["IntelliFont", "Compugraphic typeface library", "FAIS"]
kinds: ["vector"]
extensions: ["type", "lib", "typ"]
mime_types: []
platforms: ["AmigaOS", "HP PCL printers"]
developers: ["Compugraphic", "Agfa"]
first_released: ">=1987"
date_basis: "sourced limit: the year of the patent"
registry_ids:
  just_solve: "IntelliFont"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["intelliFont"]
opened_by: "closed program only"
status: researched
needs: ["date", "specification"]
---

# Intellifont

Outline fonts by Compugraphic, a maker of typesetting machines. Hewlett-Packard built the technology into its LaserJet III in 1990, and Commodore into AmigaOS 2.04 in 1991. On the Amiga a font has a `.type` file, and `.lib` files belong to it.

## How to recognise it

By TrID's list, `.type` and `.lib` files begin with `00 44 00 01 00 00 00`, and files that end in `.typ`, called a typeface library there, with `44 00 01 00 20`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| AmigaOS, from 2.04 | shows and prints them |
| HP LaserJet III and later printers with PCL 5 | print them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wikipedia: Intellifont](https://en.wikipedia.org/wiki/Intellifont)
- [Just Solve the File Format Problem: IntelliFont](http://fileformats.archiveteam.org/wiki/IntelliFont)

## Samples

- [Aminet: text/ifont](http://aminet.net/text/ifont) (address from Just Solve, not opened)

## Original software

None recorded yet.

## Related formats

- [HP PCL soft font](../h/hp-pcl-soft-font.md): the form in which a printer gets them
- [Amiga bitmap font (strike)](../a/amiga-bitmap-font.md): the Amiga's older fonts

## Technical specification

No layout has been found. HP's PCL manuals point to a paper called Intellifont Scalable Typeface Format for it, which was not found on the web.

## Open questions and notes

None recorded yet.

## Sources

- Date, printers and Amiga: [Wikipedia: Intellifont](https://en.wikipedia.org/wiki/Intellifont)
- First bytes: [TrID's definition list](https://mark0.net/soft-trid-deflist.html)
- [Just Solve the File Format Problem: IntelliFont](http://fileformats.archiveteam.org/wiki/IntelliFont)
