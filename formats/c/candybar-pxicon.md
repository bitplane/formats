---
id: candybar-pxicon
name: "CandyBar and Pixadex icon (PXICON)"
also_known_as: ["Pixadex Icon", "CandyBar Icon"]
kinds: ["icon or cursor", "document, catalogue or container"]
extensions: ["pxicon", "pixadex"]
mime_types: []
platforms: ["macOS"]
developers: ["Panic", "The Iconfactory"]
first_released: "<=2003"
date_basis: "sourced limit: a user group's letter of December 2003 lists Pixadex 1.1"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# CandyBar and Pixadex icon (PXICON)

The icon collections of two Mac programs. Pixadex, by The Iconfactory, sorts large numbers of icons. CandyBar, by Panic and The Iconfactory, changes the icons of the system. Each icon of the library is a `.pxicon` file, and one `.pixadex` file lists them all.

## How to recognise it

A `.pxicon` file is a property list in XML. The picture is not in it but in the resource fork, so a copy without the resource fork has lost the picture. The library is a binary property list named `Pixadex Icon Library.pixadex`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [candybar-pxicon-export](https://github.com/scbarton/candybar-pxicon-export/blob/24d355bdeb26be00ee587c3dc5047503ab07fe0f/README.md) | Python script for macOS; reads the library and saves every icon as ICNS |

## Documentation

- [candybar-pxicon-export: README](https://github.com/scbarton/candybar-pxicon-export/blob/24d355bdeb26be00ee587c3dc5047503ab07fe0f/README.md) and [`export_candybar.py`](https://github.com/scbarton/candybar-pxicon-export/blob/24d355bdeb26be00ee587c3dc5047503ab07fe0f/export_candybar.py): how the files are built
- [Newsletter of the Stanford/Palo Alto Macintosh Users Group, December 2003](https://archive.org/details/stanford-palo-alto-macintosh-users-group-2003-12): lists Pixadex 1.1. Only the passage that the archive's text search shows was read.

## Samples

None recorded yet.

## Original software

- [CandyBar 3.3.4](https://blog.panic.com/candybar-mountain-lion-and-beyond/), for Mac OS X 10.5 or later: Panic made it free in August 2012, without support

It was not opened for this page.

## Related formats

- [ICNS](../i/icns.md): the format of the picture inside

## Technical specification

From the script:

- `.pxicon`, data fork: a property list; the key `Name` has the name of the icon.
- `.pxicon`, resource fork: the first four bytes give the place of the data, high byte first. There follow four bytes with a length and then a whole ICNS file, which starts with `icns`.
- `.pixadex`: objects saved with Apple's NSKeyedArchiver; an icon has the class `PXIcon`.

## Open questions and notes

- Pixadex could also save collections as an iContainer. That format was not looked for.

## Sources

- [candybar-pxicon-export: README](https://github.com/scbarton/candybar-pxicon-export/blob/24d355bdeb26be00ee587c3dc5047503ab07fe0f/README.md)
- [`export_candybar.py`](https://github.com/scbarton/candybar-pxicon-export/blob/24d355bdeb26be00ee587c3dc5047503ab07fe0f/export_candybar.py)
- [Newsletter of the Stanford/Palo Alto Macintosh Users Group, December 2003](https://archive.org/details/stanford-palo-alto-macintosh-users-group-2003-12)
