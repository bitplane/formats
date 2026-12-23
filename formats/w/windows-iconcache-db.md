---
id: windows-iconcache-db
name: "Windows IconCache DB"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["db"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "~2001"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["windowsIconCacheDB"]
opened_by: "nothing found"
status: draft
needs: ["date", "versions", "specification", "reverse engineering"]
---

# Windows IconCache DB

No description yet.

## How to recognise it

Names other tools give it: `Format: Windows IconCacheDB`.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| Thumbcache Viewer | partial: open source; reads the later iconcache_*.db files (Vista on), a different format from the samples here |
| konvertor (run by dexvert, win7) | partial: dexvert notes that it "doesn't seem to work for all samples" |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://github.com/Sembiance/dexvert/blob/master/SUPPORTED.md>
- Notes: two forensic papers describe the header, paths and image data; they were found by search, not read

## Samples

- [dexvert samples: windowsIconCacheDB](https://sembiance.com/fileFormatSamples/image/windowsIconCacheDB/)
- all the older ShellIconCache kind

## Original software

- Windows itself; Windows; part of Windows
- Best starting point available: a program that writes it

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- scripts and a 010 Editor template exist for some versions
- none was confirmed to save the icons of the older ones
- the three local samples are the older ShellIconCache (signature "Win4", version 0x0401 and 0x0403), read from their headers
- no open reader was found for that kind

## Sources

- Date: no source
- <https://thumbcacheviewer.github.io>
- [dexvert: `src/format/image/windowsIconCacheDB.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/windowsIconCacheDB.js)
- <https://oro.open.ac.uk/70045> samples/windowsIconCacheDB
- <https://thinkdfir.com/2025/12/28/examining-the-iconcache-database>
- <https://archive.org/details/windows-95-iso_202503>
