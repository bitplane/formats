---
id: qbittorrent-theme
name: "qBittorrent theme"
also_known_as: []
kinds: ["document, catalogue or container", "vector"]
extensions: ["qbtheme"]
mime_types: []
platforms: ["Windows", "Linux", "Macintosh"]
developers: ["The qBittorrent project"]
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

# qBittorrent theme

The look of qBittorrent, an open program for BitTorrent downloads: a style sheet, a list of colours and icons, packed with the resource compiler of the Qt toolkit.

## How to recognise it

A file made by Qt's resource compiler, with `stylesheet.qss` and `config.json` in it.

## Versions and variants

The programs up to 4.5 were built with Qt 5, since 4.6 with Qt 6. The contents stay the same, but a theme should be packed with the matching compiler.

## What opens it

| Program | What it does |
|---|---|
| qBittorrent | uses them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- qBittorrent wiki, [Create custom themes for qBittorrent](https://github.com/qbittorrent/qBittorrent/wiki/Create-custom-themes-for-qBittorrent)

## Samples

None recorded yet.

## Original software

- qBittorrent, since 4.2.2

## Related formats

- [Scalable Vector Graphics](../s/scalable-vector-graphics.md)

## Technical specification

| Name in the package | Contents |
|---|---|
| `stylesheet.qss` | style sheet in the language of Qt, much like CSS |
| `config.json` | an object `colors`. Names such as `Palette.Window`, `Log.Warning` or `TransferList.Uploading`, values `#rrggbb` or colour names of SVG. Since 4.3.0 |
| `icons/…` | pictures that take the place of the program's own icons of the same name, since 4.3.0 |
| anything else | pictures for the style sheet, called from there with `url(:/uitheme/name.svg)` |

## Open questions and notes

- The container of Qt itself is not described here.

## Sources

- Date: no source
- [qBittorrent wiki, themes](https://github.com/qbittorrent/qBittorrent/wiki/Create-custom-themes-for-qBittorrent)
