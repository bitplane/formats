---
id: promethean-flipchart
name: "Promethean flipchart"
also_known_as: ["ActivInspire flipchart", "Activstudio flipchart", "Activprimary flipchart"]
kinds: ["document, catalogue or container", "vector"]
extensions: ["flipchart", "flp"]
mime_types: []
platforms: ["Windows", "Classic Mac OS", "macOS", "Linux"]
developers: ["Promethean"]
first_released: "<=2009"
date_basis: "sourced limit: ActivInspire of March 2009 opens the older .flp files"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "reverse engineering", "second reader"]
---

# Promethean flipchart

Pages for an electronic whiteboard at school, made with the programs that Promethean sells with its boards: first Activstudio and Activprimary, then ActivInspire. A flipchart is a set of pages with lines, shapes, text, pictures, video and Flash films, together with the notes that were written on the board.

## How to recognise it

By TrID's list. The two endings are two different formats.

| File | How it starts | Made from |
|---|---|---|
| `.flipchart` (ActivInspire) | ` Bamboo ` with a space before and after, then `1.0` in UTF-16 at offset 14 and `10.fpg` at 32 | 19 files |
| `.flp` (Activstudio, Activprimary) | a ZIP file (`PK`); names in it are `1.FPG`, `1.THM`, `INFO` and names with `.AO2`; the text `PANDA 10` occurs | 13 files |

## Versions and variants

| Year | Program |
|---|---|
| 1997 | PandA, the first program, renamed Activstudio in 2000 |
| 2001 | Activstudio |
| 2004 | Activstudio 2, and Activprimary for younger pupils |
| 2007 | version 3 of both |
| 2009 | ActivInspire, which replaced both. It opens `.flp` but saves only `.flipchart` |

The `.flp` files are packed as in PKZip. The packing of `.flipchart` is Promethean's own.

## What opens it

| Program | What it does |
|---|---|
| ActivInspire (Windows, Mac, Linux, closed) | opens both kinds, saves `.flipchart` |
| Activstudio, Activprimary (Windows, Mac, closed) | the older programs, for `.flp` |
| [Claw-ED](https://github.com/SirhanMacx/Claw-ED/blob/18f2e223cdd166e9d19fb20d588433fc7883b09f/clawed/formats/flipchart.py) (open source) | has a reader for `.flipchart` that expects a ZIP file with XML or SVG pages. That doesn't fit the first bytes above, so it is unproven |

## Documentation

No description of the bytes was found.

- [Activstudio at HandWiki](https://handwiki.org/wiki/Software:Activstudio): history, contents and packing of both kinds
- [TrID's definition of .flipchart](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/flipchart.trid.xml), from 19 files
- [TrID's definition of .flp](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/flp-as.trid.xml), from 13 files

## Samples

Copies of teachers' wikis at the Internet Archive, each a ZIP file:

- [concordinspire](https://archive.org/details/wiki-concordinspire.wikispaces.com), with 18 `.flipchart` and 26 `.flp` files
- [Activstudio-3](https://archive.org/details/wiki-activstudio-3.wikispaces.com), with 12 `.flp` files
- [ActivStudio Skills Toolkit](https://archive.org/details/wiki-activstudioskills.wikispaces.com), with one `.flp` file

## Original software

At the Internet Archive:

- [ACTIVprimary 2](https://archive.org/details/activprimary-cd-2) (2005)
- [Activstudio 3.5](https://archive.org/details/disk-2_202501)
- [ActivInspire 1.6](https://archive.org/details/activ-inspire-1.6-slovak), in Slovak

None of them was opened for this page.

## Related formats

- [NetMeeting Whiteboard](../n/netmeeting-whiteboard.md): whiteboard pages of another program

## Technical specification

The `.flp` file is an ordinary ZIP file, so its parts can be taken out. From the names, `1.FPG` is the first page and `1.THM` its small picture; that is a guess. The layout of the parts isn't known.

The `.flipchart` file names its first page `10.fpg`, so the pages may be of the same kind as in `.flp`, inside another container. That too is a guess.

## Open questions and notes

- ActivInspire reads the older files. The same flipchart in both forms would show how much the new container and the old one share.
- A book on the program, [Mastering ActivInspire](https://archive.org/details/masteringactivin0000warn) by Gene Warner (2009), can be borrowed at the Internet Archive. It was not opened for this page.

## Sources

- Date: [Activstudio at HandWiki](https://handwiki.org/wiki/Software:Activstudio), which has ActivInspire in March 2009 and says that it opens `.flp`
- [TrID's definition of .flipchart](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/flipchart.trid.xml)
- [TrID's definition of .flp](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/flp-as.trid.xml)
