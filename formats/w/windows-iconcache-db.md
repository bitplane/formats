---
id: windows-iconcache-db
name: "Windows IconCache DB"
also_known_as: ["ShellIconCache", "IconCache.db"]
kinds: ["document, catalogue or container"]
extensions: ["db"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "~2001"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["windowsIconCacheDB"]
opened_by: "open tool"
status: researched
needs: ["date", "versions", "specification", "reverse engineering"]
---

# Windows IconCache DB

A hidden file in which Windows keeps the icons it has already loaded, so that it can show them faster.

## How to recognise it

The older kind starts with `48 00 00 00` and the text `Win4`. The newer kind starts with `CMMM`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| `ShellIconCache`, `IconCache.db` | not found | One file, starts with `Win4` after 4 bytes | [TrID definitions](https://mark0.net/soft-trid-e.html) |
| `iconcache_*.db` | Windows Vista | One file for each size, starts with `CMMM`; same kind as the [thumbnail cache](../w/windows-thumbnail-cache.md) | [Thumbcache Viewer](https://thumbcacheviewer.github.io) |

## What opens it

| Program | What it does |
|---|---|
| Thumbcache Viewer | open source; reads only the newer kind |
| Konvertor | reads some of the older files, by dexvert's notes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Think DFIR: Examining the IconCache database](https://thinkdfir.com/2025/12/28/examining-the-iconcache-database) (not checked)
- [Open University: a study of the IconCache](https://oro.open.ac.uk/70045) (not checked)

## Samples

- [dexvert samples: windowsIconCacheDB](https://sembiance.com/fileFormatSamples/image/windowsIconCacheDB/)

## Original software

None recorded yet.

## Related formats

- [Windows thumbnail cache](../w/windows-thumbnail-cache.md): the newer kind is stored the same way

## Technical specification

Not written yet.

## Open questions and notes

- Both documents above are on sites that refuse automated readers. They are said to describe the layout, so a person should look at them.

## Sources

- Date: no source
- <https://thumbcacheviewer.github.io>
- [dexvert: `src/format/image/windowsIconCacheDB.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/windowsIconCacheDB.js)
- [TrID definitions](https://mark0.net/soft-trid-e.html)
