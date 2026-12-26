---
id: webmin-theme
name: "Webmin theme"
also_known_as: ["Usermin theme"]
kinds: ["document, catalogue or container", "raster"]
extensions: ["wbt", "wbt.gz"]
mime_types: []
platforms: ["Linux"]
developers: ["Webmin"]
first_released: ""
date_basis: "no source"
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

# Webmin theme

The look of Webmin, a program for managing a server with a web browser. A theme is a folder of pictures, style settings and program parts that takes the place of Webmin's own files.

## How to recognise it

A tar archive, mostly packed with gzip, with the ending `.wbt` or `.wbt.gz`. It holds one folder for each theme. In the folder is a file `theme.info`. A Webmin module is packed in the same way but has `module.info` instead.

## Versions and variants

- **Full theme.** Lies over Webmin's own files.
- **Overlay theme**, since Webmin 1.450. It has the line `overlay=1` and changes another theme. `overlays=` names the themes it fits.
- Themes can also be packed as RPM or DEB files.

## What opens it

| Program | What it does |
|---|---|
| Webmin | installs and shows themes (Perl) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Creating themes](https://webmin.com/docs/development/creating-themes)
- [Creating overlay themes](https://webmin.com/docs/development/creating-overlay-themes/)

## Samples

None recorded yet.

## Original software

Webmin.

## Related formats

None known.

## Technical specification

### The archive
Webmin looks at the first two bytes. It unpacks files made with `compress` (1F 9D), gzip (1F 8B) and bzip2 (`BZ`) first. The rest must be a tar archive. Every folder at the top must hold `theme.info` or `module.info`, or the whole file is refused.

### `theme.info`
Lines of the form `name=value`.

| Name | Meaning |
| --- | --- |
| `desc` | name of the theme, always needed |
| `version` | version of the theme |
| `depends` | version of Webmin or modules it needs |
| `webmin`, `usermin` | 1 if it is made for this program |
| `overlay`, `overlays` | see Versions |

### Pictures
The folder lies over Webmin's root folder: if a file with the same path is in the theme, Webmin sends that one. So `images/newlogo.gif` replaces the picture of the main menu, and `useradmin/images/icon.gif` the icon of one module. In old Webmin versions titles are built of pictures, one for each letter, which a theme can replace too.

### `config`
An optional file, again `name=value`.

| Name | Meaning |
| --- | --- |
| `cs_page`, `cs_text`, `cs_link` | colours of page, text and links as `RRGGBB` |
| `tb`, `cb` | attributes for the head row and the body of tables |
| `bgimage` | background picture |
| `texttitles` | 1: titles as text, not as letter pictures |
| `headhtml`, `headinclude` | HTML, or a file with HTML, for the head of each page |
| `prebody`, `postbody` | HTML at the start and the end of each page |
| `functions` | a Perl file that takes over the drawing of pages and buttons |

## Open questions and notes

- A theme can hold programs as well as pictures, and Webmin runs them.
- Still to find: date of the first themes

## Sources

- Date: no source
- [Webmin, code that installs a module or theme](https://github.com/webmin/webmin/blob/62c32a3d4daa426ae78ba305ec519c79ff4ec54f/webmin/webmin-lib.pl)
- [Webmin, `theme.info` of the Framed Theme](https://github.com/webmin/webmin/blob/62c32a3d4daa426ae78ba305ec519c79ff4ec54f/gray-theme/theme.info)
- [Creating themes](https://webmin.com/docs/development/creating-themes)
- [Creating overlay themes](https://webmin.com/docs/development/creating-overlay-themes/)
