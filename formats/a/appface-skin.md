---
id: appface-skin
name: "AppFace skin (URF)"
also_known_as: ["UI Resource File"]
kinds: ["document, catalogue or container", "raster"]
extensions: ["urf"]
mime_types: []
platforms: ["Windows"]
developers: ["Matinsoft"]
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
needs: ["date", "specification"]
---

# AppFace skin (URF)

Skins for AppFace, a library that gives a new look to the windows of a program. URF stands for "UI Resource File". One file is one skin and has all its pictures, measures and sounds.

## How to recognise it

Bytes `A1 A0 AE AB BC A8 AA A8 A0 A8` at the start and `A8 A8` at 20 and at 24, by a TrID definition made from 31 files.

## Versions and variants

The maker names three kinds. Basic skins come from Matinsoft and work for everybody. Powerful skins are made with the maker's SkinTool, and need a registered AppFace once the trial is over. Personal skins work only for the person who made them.

## What opens it

| Program | What it does |
|---|---|
| AppFace by Matinsoft | the program itself; its SkinTool makes the files |

## Documentation

- [TrID: `urf`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/u/urf.trid.xml): the first bytes
- [AppFace, page about URF files, 2006](https://web.archive.org/web/20060411160356/http://www.appface.com:80/chs/urf.htm), in Chinese: what is in a file and which kinds there are

## Samples

- Skins from the maker's site: [`blue.urf`](https://web.archive.org/web/20081021110733/http://www.appface.com:80/download/urf/blue.urf), [`clay.urf`](https://web.archive.org/web/20060622144528/http://www.appface.com:80/download/urf/clay.urf), [`gtclassic.urf`](https://web.archive.org/web/20060622090855/http://www.appface.com:80/download/urf/basic%20urf/gtclassic.urf)

## Original software

- Copies of the maker's own files: [`audk.exe`, 2006](https://web.archive.org/web/20060211093815/http://www.appface.com:80/download/audk.exe) and [`appface.zip`, 2007](https://web.archive.org/web/20070120072820/http://www.appface.com:80/download/appface.zip). They were not opened for this page

## Related formats

None known.

## Technical specification

From the maker's page: the pictures can be BMP, JPEG or GIF. The files are packed before they go into the skin, which then has about 30 KB. The layout is not described.

## Open questions and notes

- No description of the bytes was found.
- A search in the source code on GitHub gave only copies of TrID's definition.

## Sources

- Date: no source
- [TrID: `urf`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/u/urf.trid.xml)
- [AppFace, page about URF files, 2006](https://web.archive.org/web/20060411160356/http://www.appface.com:80/chs/urf.htm)
