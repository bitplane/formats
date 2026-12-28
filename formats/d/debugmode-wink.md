---
id: debugmode-wink
name: "Debugmode Wink tutorial"
also_known_as: ["WNK"]
kinds: ["animation", "document, catalogue or container"]
extensions: ["wnk", "wtp", "wfc"]
mime_types: []
platforms: ["Windows"]
developers: ["Debugmode (Satish Sampath)"]
first_released: "2003"
date_basis: "year on the ArchiveTeam wiki, for the program"
registry_ids:
  just_solve: "Wink"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["specification", "software that opens it"]
---

# Debugmode Wink tutorial

Tutorials made of screenshots, with notes, sound and buttons. Each screenshot is a frame. The program saves the result as Flash, a Windows program, PDF, PostScript or HTML. Its last release was in 2008.

## How to recognise it

| Ending | File | Start |
|---|---|---|
| `.wnk` | project | ASCII `RPKW`. The wiki has `RPKWI`, but in the first three files under Samples the bytes `00 01` follow |
| `.wtp` | template | `WTP ` for version 1, `WTP2` for versions 2 and 3 (from TrID) |
| `.wfc` | control bar | XML that begins with `<ControlBar>` or `<FlashControlBar>` (from TrID) |

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Wink | makes and opens the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ArchiveTeam wiki: Wink](http://fileformats.archiveteam.org/wiki/Wink)
- [TrID's list](https://mark0.net/soft-trid-deflist-w.html)

## Samples

- [`websample.wnk`](https://github.com/glepore70/pronom-research/raw/2217b83abef3a2eb9b0b39f0b8b4b5ec798d3fc0/sample_files/w/wnk/websample.wnk) (52,917 bytes)
- [`sample.wnk`](https://github.com/glepore70/pronom-research/raw/2217b83abef3a2eb9b0b39f0b8b4b5ec798d3fc0/sample_files/w/wnk/sample.wnk) (431,304 bytes)
- [`tutorial.wnk`](https://github.com/glepore70/pronom-research/raw/2217b83abef3a2eb9b0b39f0b8b4b5ec798d3fc0/sample_files/w/wnk/tutorial.wnk) (896,754 bytes)
- [`secondlife_createaccount.wnk`](https://archive.org/download/WinkTutorialCreatingAnAccountWithSecondLife/secondlife_createaccount.zip/secondlife_createaccount.wnk) (45,762,962 bytes)

## Original software

- [Wink](https://www.debugmode.com/wink/) (not checked: the site refuses automated readers)

## Related formats

- [WINK animation](../w/wink-animation-pc98.md): another format with this name

## Technical specification

No layout was found.

## Open questions and notes

None recorded yet.

## Sources

- [ArchiveTeam wiki: Wink](http://fileformats.archiveteam.org/wiki/Wink)
- [TrID's list](https://mark0.net/soft-trid-deflist-w.html)
- The first three files under Samples: the start
