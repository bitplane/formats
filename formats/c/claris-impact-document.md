---
id: claris-impact-document
name: "Claris Impact document"
also_known_as: ["ClarisImpact drawing"]
kinds: ["vector", "document, catalogue or container"]
extensions: ["cid", "cit", "idrw"]
mime_types: []
platforms: ["Classic Mac OS", "Windows"]
developers: ["Claris"]
first_released: "1993"
date_basis: "sourced: tested as a new product in November 1993"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["specification", "reverse engineering", "software that opens it"]
---

# Claris Impact document

Documents of Claris Impact, a Macintosh and later also Windows program for business graphics: drawings, organisation charts, timelines, calendars, tables, data charts, outlines and presentations.

## How to recognise it

By TrID's list, made from 52 files, the file starts with `02 02 D0 00`, then `CIPT`, then `00 00 50 00 00 00`.

Ten drawings that came with version 2.0 for Windows were looked at. They start a little differently:

| Position | Drawings, `.cid` | Empty template, `.cit` |
|---|---|---|
| 0 | `02 00 C6 00` or `02 00 C8 00` | `02 02 C3 00` |
| 4 | `CIPT` | `CIPT` |
| 8 | `00 00 50 00 00 00` | `00 00 50 00 00 00` |

So it is safest to go by `CIPT` at position 4.

On the Macintosh the file needs no ending. `.cid` is the ending on Windows, and `.cit` marks a template. `.idrw` is given in a list of endings, and no other source was found for it.

## Versions and variants

| Version | Year | |
|---|---|---|
| 1.0 | 1993 | Macintosh |
| 2.0 | 1995 | Macintosh and Windows. By Macworld the two exchange files without a translator. New are an outliner, a slide sorter, charts from imported data and seven more sets of flowchart symbols |

Most files of 2.0 for Windows are dated April to October 1995; Macworld tested the Macintosh one in February 1996.

## What opens it

| Program | What it does |
|---|---|
| Claris Impact 1.0 (Macintosh, closed) | the program itself |
| Claris Impact 2.0 (Macintosh and Windows, closed) | the program itself |

No other reader was found.

## Documentation

No description of the file was found.

- [Claris Impact User's Guide](https://archive.org/details/clarisimpact10bv1), a scan with the program at the Internet Archive ([text](https://archive.org/download/clarisimpact10bv1/UsersGuide_djvu.txt)). By the guide, the program opens and saves other formats with Claris's translators, XTND. It names text, PICT, export to EPSF and import from MacDraw II. Tables and charts can come from Excel 3.0 and ClarisWorks
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/c/cid-ci.trid.xml)

## Samples

- [`CALENDAR.CID`](https://archive.org/download/PCManiaCD47/PCMania%20CD%2047_1.iso/CI2TRIAL%2FIMPACT20%2FDATADRAW%2FACTIVITY%2FCALENDAR.CID), a calendar, 12909 bytes
- [`TIMELINE.CID`](https://archive.org/download/PCManiaCD47/PCMania%20CD%2047_1.iso/CI2TRIAL%2FIMPACT20%2FDATADRAW%2FACTIVITY%2FTIMELINE.CID), a timeline, 12808 bytes
- [`ORG4FLD.CID`](https://archive.org/download/PCManiaCD47/PCMania%20CD%2047_1.iso/CI2TRIAL%2FIMPACT20%2FDATADRAW%2FHR%2FORG4FLD.CID), an organisation chart, 33519 bytes
- [`BDAYCAL.CID`](https://archive.org/download/PCManiaCD47/PCMania%20CD%2047_1.iso/CI2TRIAL%2FIMPACT20%2FDATADRAW%2FHR%2FBDAYCAL.CID), a calendar of birthdays, 11837 bytes
- [`BUDGET.CID`](https://archive.org/download/PCManiaCD47/PCMania%20CD%2047_1.iso/CI2TRIAL%2FIMPACT20%2FDATADRAW%2FPROJECT%2FBUDGET.CID), a budget, 12322 bytes
- [`PROJTASK.CID`](https://archive.org/download/PCManiaCD47/PCMania%20CD%2047_1.iso/CI2TRIAL%2FIMPACT20%2FDATADRAW%2FPROJECT%2FPROJTASK.CID), the tasks of a project, 12689 bytes
- Four more `.CID` files, a template and the clip art stand beside them on the [CD of PCManía 47](https://archive.org/details/PCManiaCD47), in `CI2TRIAL/IMPACT20` of the first disc. The kind of drawing is told from the file names; none was opened in the program

## Original software

- [Claris Impact 1.0](https://winworldpc.com/product/claris-impact) at WinWorld
- [Claris Impact 1.0Bv1](https://archive.org/details/clarisimpact10bv1) at the Internet Archive, with the box, the manuals and five floppy disks

- [Claris Impact 2.0 for Windows, trial version](https://archive.org/details/PCManiaCD47), on the first CD of the Spanish magazine PCManía 47, in the folder `CI2TRIAL`

None of them was opened for this page.

## Related formats

- [ClarisDraw](../c/clarisdraw.md) and [MacDraw](../m/macdraw.md): drawings by the same company. Impact has a translator for MacDraw II
- [ClarisWorks drawing](../c/clarisworks-drawing.md): the clip art (`.clb`) and the styles that come with Impact 2.0 carry `BOBO` at position 4, the mark of ClarisWorks

## Technical specification

The layout isn't described anywhere that was found. The program itself is there, so it can be worked out from it. Saving a drawing and exporting the same one as PICT would show what each part means.

## Open questions and notes

- Whether a presentation starts like a drawing. The calendars, timelines and organisation charts looked at all start the same way
- What the changing third byte means
- The source of `.idrw`

## Sources

- [Claris Impact at WinWorld](https://winworldpc.com/product/claris-impact)
- [Claris Impact User's Guide](https://archive.org/details/clarisimpact10bv1)
- [text](https://archive.org/download/clarisimpact10bv1/UsersGuide_djvu.txt)
- [Macwelt, November 1993](https://archive.org/details/macwelt-1993-complete), page 36: test of the new program
- [Macworld, February 1996](https://archive.org/details/MacWorld9602February1996), page 66: test of version 2.0
- [PCManía 47](https://archive.org/details/Pcmania47), 1996, about the trial version on its CD
- [CD of PCManía 47](https://archive.org/details/PCManiaCD47)
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/c/cid-ci.trid.xml)
