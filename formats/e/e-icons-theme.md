---
id: e-icons-theme
name: "E-Icons theme"
also_known_as: ["EIT"]
kinds: ["icon or cursor"]
extensions: ["eit", "ei_"]
mime_types: []
platforms: ["Windows"]
developers: ["Giovanni La Sala"]
first_released: "<=2000"
date_basis: "sourced limit: the oldest themes"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: []
---

# E-Icons theme

Themes of E-Icons, a program that changes the icons of the Windows desktop. It was called EasyIcons 98 before. A theme is a small text that says which icon stands for what. The icons themselves lie beside it in an icon library, `.icl`.

## How to recognise it

It is text and has a line `[EasyIcons98]`. In most themes that isn't the first line, as some lines about the maker stand before it.

In the archive of the program the themes end in `.EI_`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| E-Icons (Windows, closed) | uses the theme |
| A text editor | shows it |

## Documentation

No description was found.

## Samples

- `ei415.zip` of [E-Icons](https://archive.org/details/tucows_194339_E-Icons) has 10 of them, with their icon libraries

## Original software

- [E-Icons 4.15](https://archive.org/details/tucows_194339_E-Icons) (2002) at the Internet Archive

Its themes were opened for this page. The program was not run.

## Related formats

- [Icon library](../i/icon-library.md): the file with the icons
- [Icon library (Easy Icons)](../i/icon-library-easy-icons.md): libraries of Easy Icons, a program by another maker

## Technical specification

This was worked out from the 10 themes of version 4.15. The file has three parts:

| Part | What stands in it |
|---|---|
| `[EasyIcons98]` | `Path=App`. Two of the themes also switch groups on: `Desktop`, `Start`, `Drives`, `Folders`, `Files` and `Others`, each with `Yes` |
| `[IconFile]` | for each icon of the desktop, the file it is taken from |
| `[IconIndex]` | for each icon of the desktop, its number in that file |

The last two parts have the same keys, 53 in most themes. Some of them are `MyCPU`, `NetNgh`, `BinE`, `BinF`, `IE`, `MyDocs`, `HD` and `CDROM`. All icons of a theme come from one library here.

Example:

```
[IconFile]
MyCPU=cloud.icl
```

## Open questions and notes

None recorded yet.

## Sources

- Date: [E-Icons 4.15](https://archive.org/details/tucows_194339_E-Icons), where the oldest themes are of 19 April 2000
- [E-Icons 4.15](https://archive.org/details/tucows_194339_E-Icons): 10 themes and the text file
