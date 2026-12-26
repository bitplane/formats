---
id: simple-machines-forum-theme
name: "Simple Machines Forum theme"
also_known_as: ["SMF theme"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["tar.gz", "tgz", "zip"]
mime_types: []
platforms: ["web server"]
developers: ["Simple Machines"]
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

# Simple Machines Forum theme

The look of the web forum program Simple Machines Forum (SMF): page templates in PHP, a style sheet and a folder of small pictures.

## How to recognise it

A tar archive packed with gzip, or a ZIP file, with the files of one theme folder. The mark is the file `theme_info.xml`, whose first element is `theme-info`.

## Versions and variants

Since SMF 2.1 the element `install` with the forum versions is needed. Without it the theme is refused.

## What opens it

| Program | What it does |
|---|---|
| Simple Machines Forum | installs and uses themes (PHP) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SMF, the code that installs themes](https://github.com/SimpleMachines/SMF/blob/18b7bd054068fe8c94fa2ccc31705244888f3a5d/Sources/Actions/Admin/Themes.php)

## Samples

- [The theme "Classic"](https://github.com/SimpleMachines/classic)

## Original software

Simple Machines Forum.

## Related formats

None known.

## Technical specification

| Name | Contents |
| --- | --- |
| `theme_info.xml` | name, version and base of the theme |
| `*.template.php` | the page templates |
| `css/` | style sheets |
| `images/` | the pictures, GIF or PNG |
| `images/thumbnail.png` | preview |
| `images/thumbnail_VARIANT.png` | preview of a variant, if the theme has several |

### `theme_info.xml`

| Element | Meaning |
| --- | --- |
| `id` | unique name, `author:theme` |
| `version` | version of the theme |
| `name`, `author`, `website` | shown to the user |
| `layers` | layers of the page, usually `html,body` |
| `templates` | templates loaded at the start, usually `index` |
| `based-on` | empty, `default`, or another theme. Files missing here are taken from there |
| `images` | name of the picture folder if it isn't `images` |
| `install for="…"` | versions of the forum it is made for |
| `extra` | further settings |

The pictures have fixed names, which the templates use. A new theme starts with a copy of the whole picture folder of the default theme.

## Open questions and notes

- The templates are programs. The forum runs them.

## Sources

- Date: no source
- [SMF, the code that unpacks archives](https://github.com/SimpleMachines/SMF/blob/18b7bd054068fe8c94fa2ccc31705244888f3a5d/Sources/PackageManager/PackageUtils.php)
- [SMF, `Theme.php`](https://github.com/SimpleMachines/SMF/blob/18b7bd054068fe8c94fa2ccc31705244888f3a5d/Sources/Theme.php)
- [The theme "Classic", `theme_info.xml`](https://github.com/SimpleMachines/classic/blob/11040533eb90d13d2b312d6f35d2789abfb71907/theme_info.xml)
- [SMF, the code that installs themes](https://github.com/SimpleMachines/SMF/blob/18b7bd054068fe8c94fa2ccc31705244888f3a5d/Sources/Actions/Admin/Themes.php)
