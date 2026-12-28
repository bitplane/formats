---
id: x-finder-theme
name: "X-Finder theme"
also_known_as: []
kinds: ["icon or cursor", "document, catalogue or container"]
extensions: ["lzh"]
mime_types: []
platforms: ["DOS"]
developers: ["Toshiki Sasabe"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "documentation", "samples"]
---

# X-Finder theme

Icons for X-Finder, a file manager. A theme is an LZH archive of `.icn` files.

## How to recognise it

An LZH archive: `-lh0-` stands at offset 2, so the files in it are stored without packing. Names such as `1FLASH.ICN`, `3RAMDISK.ICN`, `4ROMDISK.ICN` and `CURSOR.ICN` tell a theme from other archives. By a TrID definition made from 15 files.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| X-Finder by Toshiki Sasabe | the program itself |

## Documentation

- [TrID: `lzh-x-finder`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/l/lzh-x-finder.trid.xml): the first bytes
- [X-Finder Gallery, 2001](http://web.archive.org/web/20010715203309/http://www.ne.jp/asahi/alpha/beta/xf/): lists the versions. Beta 8 of version 11 brought pictures behind the icons

## Samples

None recorded yet.

## Original software

- From the same page: [version 11, beta 13](http://web.archive.org/web/20010715203309/http://www.ne.jp/asahi/alpha/beta/xf/XFR11B13.ZIP), [beta 12](http://web.archive.org/web/20010715203309/http://www.ne.jp/asahi/alpha/beta/xf/XFR11B12.ZIP) and [XBG Tools!](http://web.archive.org/web/20010715203309/http://www.ne.jp/asahi/alpha/beta/xf/XBGTOOLS.ZIP), which makes, converts and shows `.xbg` pictures. The links were not opened

## Related formats

None known.

## Technical specification

A plain LZH archive. The layout of the `.icn` files in it was not looked for.

## Open questions and notes

- `.xbg` is another picture format of X-Finder; it has no page yet.

## Sources

- Date: no source
- [TrID: `lzh-x-finder`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/l/lzh-x-finder.trid.xml)
- [X-Finder Gallery, 2001](http://web.archive.org/web/20010715203309/http://www.ne.jp/asahi/alpha/beta/xf/)
