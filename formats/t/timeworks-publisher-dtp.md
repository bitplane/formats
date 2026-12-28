---
id: timeworks-publisher-dtp
name: "Timeworks Publisher and Publish-It document"
also_known_as: ["DTPI", "PressWorks document"]
kinds: ["document, catalogue or container"]
extensions: ["dtp", "tpl", "pui"]
mime_types: []
platforms: ["DOS", "Windows", "Atari ST"]
developers: ["GST Software"]
first_released: "1987"
date_basis: "release of Timeworks Publisher"
registry_ids:
  just_solve: ""
  pronom: ["fmt/1415 fmt/1416"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["specification", "samples", "software that opens it"]
---

# Timeworks Publisher and Publish-It document

Pages of a layout program from the British company GST Software. Other firms sold it under many names, such as Timeworks Publisher, Publish-It, PressWorks, 1st Press, Key Publisher, CompuWorks Publisher and Greenstreet Publisher. All of them use the same file format.

## How to recognise it

| Form | Start |
|---|---|
| older | ASCII `DTPI`; the file ends with `EODF` |
| later | the same data in a stream `Contents` or `CONTENTS` of a Microsoft Compound File |

Templates end in `.tpl`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Timeworks Publisher and its other names | make and open the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Tyler Thorsted: Greenstreet](https://preservation.tylerthorsted.com/2023/05/12/greenstreet/), with a list of the names
- [TrID's list](https://mark0.net/soft-trid-deflist-d.html), with first bytes from sample files
- [German manual of Timeworks Desktop Publisher 1.00](https://archive.org/details/timeworks-desktop-publisher-fur-den-atari-st-v-1.00-1987) (1987) for the Atari ST. It was not opened for this page
- [Manuals of Publisher 2](https://archive.org/details/publisher-2-timeworks) (1991) for the Atari ST. They were not opened for this page

## Samples

None recorded yet.

## Original software

- [Wikipedia: Timeworks Publisher](https://en.wikipedia.org/wiki/Timeworks_Publisher)
- [Publish-It 1.10 to 1.21](https://winworldpc.com/product/publish-it) (1988 to 1991) for DOS and GEM, at WinWorld, with later versions
- [Timeworks Publisher](https://archive.org/details/TimeworksPublisher) (1992). It was not opened for this page

## Related formats

- [GST ART](../g/gst-art.md): drawings of the program sold with it. A document can have them inside.

## Technical specification

No layout was found. TrID's samples have the names `FTAB`, `FKEY`, `PAGE`, `POFS`, `PSTY` and `TEXT` in the file, which look like the names of its parts.

## Open questions and notes

- [FILExt's list](https://filext.com/list/p) gives the ending `.pui` for a file saved by Publish-It (not checked: the site refuses automated readers). No other source has it

## Sources

- [Tyler Thorsted: Greenstreet](https://preservation.tylerthorsted.com/2023/05/12/greenstreet/)
- [TrID's list](https://mark0.net/soft-trid-deflist-d.html)
