---
id: aston-3pic
name: "Aston 3PIC"
also_known_as: ["3PIC"]
kinds: ["raster"]
extensions: ["3pic"]
mime_types: []
platforms: ["Windows"]
developers: ["Gladiators Software"]
first_released: "<=2006"
date_basis: "sourced limit: the year of the makers' tutorial"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples"]
---

# Aston 3PIC

A picture in three parts for bars and buttons that change their width: a left end, a middle that repeats, and a right end. It is used in themes for Aston, a program that replaces the desktop of Windows.

## How to recognise it

A ZIP archive with the ending `.3pic` that holds files named `left`, `right` and `tiled`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Aston 1.9.2 and later | uses the pictures on the taskbar and in the main menu |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

The makers' [tutorial](http://www.astonshell.com/aston/tutorial/resources.html) describes the archive.

## Samples

None recorded yet.

## Original software

- [Aston, October 2004](https://archive.org/details/tucows_194336_Aston) for Windows, without a version number. It was not opened for this page
- [Aston](http://www.astonshell.com/), the site of the makers

## Related formats

- [Aston theme](../a/aston-theme.md) holds such pictures.
- [Aston ANK animated object](../a/aston-ank.md) is the animated object of the same themes.

## Technical specification

The archive holds these files, without any folder:

| File | Content |
|---|---|
| `left.*` | left end, BMP or PNG |
| `right.*` | right end, BMP or PNG |
| `tiled.*` | middle, repeated to fill the width |
| `glass-left.png` | optional layer over the left end |
| `glass-right.png` | optional layer over the right end |
| `glass-tiled.png` | optional layer over the middle |

The layers are PNG files with 32 bits per pixel.

Text, such as the name on a taskbar button, always stands on the middle part. The two ends set the smallest width.

## Open questions and notes

None recorded yet.

## Sources

- [Resource types, Aston tutorial](http://www.astonshell.com/aston/tutorial/resources.html)
- [Taskbar, Aston tutorial](http://www.astonshell.com/aston/tutorial/tasktray.html)
