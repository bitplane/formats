---
id: iconpackager-theme
name: "IconPackager theme"
also_known_as: ["icon package", "IP"]
kinds: ["icon or cursor", "document, catalogue or container"]
extensions: ["iconpackage", "ip"]
mime_types: []
platforms: ["Windows"]
developers: ["Stardock"]
first_released: "<=2008"
date_basis: "sourced limit: a magazine of 2008 describes installing a set by double-clicking its `.iconpackage` file"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification", "MIME type"]
---

# IconPackager theme

A set of icons that replaces those of Windows, for IconPackager by Stardock. A set is a folder with one `.iconpackage` file and all its icons. For passing on, it is packed into a ZIP file with the ending `.ip`.

## How to recognise it

| Ending | First bytes | Then |
|---|---|---|
| `.ip` | `50 4B 03 04` | an ordinary ZIP; one of the names inside ends in `.iconpackage` |
| `.iconpackage` | not recorded | |

This is from TrID, 20 files.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [IconPackager](https://www.stardock.com/products/iconpackager/) | installs, shows and makes the sets |
| Any ZIP program | takes the parts out of an `.ip` file |

## Documentation

- [Popsoft magazine](https://archive.org/details/popsoft-magazine_202403) (2008, in Chinese): on installing a set
- [IconPackager 5 Guide](https://www.stardock.com/products/iconpackager/help) (2009), by the maker

## Samples

- [Windows 7 Complete.ip](https://github.com/extratone/IconPackager/blob/4c7524fbac4d5387d5264901efca2bd3ef8e72ac/Windows%207%20Complete/Windows%207%20Complete.ip)

## Original software

- [IconPackager](https://www.stardock.com/products/iconpackager/), on the maker's site

It was not opened for this page.

## Related formats

None known.

## Technical specification

The `.ip` file is a ZIP. The contents of the `.iconpackage` file are not published, and no open reader was found.

## Open questions and notes

- The company TGTSoft once took Stardock to court over the rights to the format, says Wikipedia.

## Sources

- [TrID definition, `ip`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/i/ip.trid.xml)
- [IconPackager](https://en.wikipedia.org/wiki/IconPackager), Wikipedia
- [Popsoft magazine](https://archive.org/details/popsoft-magazine_202403)
- [IconPackager 5 Guide](https://www.stardock.com/products/iconpackager/help)
