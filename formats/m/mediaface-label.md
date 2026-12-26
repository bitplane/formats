---
id: mediaface-label
name: "Neato MediaFACE label"
also_known_as: ["NTF", "MFP", "NTP", "NTT"]
kinds: ["document, catalogue or container"]
extensions: ["ntf", "mfp", "ntp", "ntt"]
mime_types: []
platforms: ["Windows"]
developers: ["Neato", "Fellowes"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "samples", "software that opens it"]
---

# Neato MediaFACE label

Labels and covers for CDs, DAT tapes, floppy disks and more. Neato sold the program with its label sheets. A document has the template, pictures, text, colours and the grid.

## How to recognise it

`.mfp` and `.ntt` files are Microsoft Compound Files. In TrID's samples `.mfp` files have the text `MFFACEBACKGROUND IMAGE CONTENTS` with two bytes for each character, in capitals here.

## Versions and variants

| Ending | Use | Source |
|---|---|---|
| `.ntp` | documents of version 1. MediaFACE II can import them | manual |
| `.ntf` | documents of MediaFACE II. Version 1 cannot open them | manual |
| `.mfp` | documents of MediaFACE II | TrID |
| `.ntt` | empty templates | manual, TrID |

## What opens it

| Program | What it does |
|---|---|
| MediaFACE II | makes and opens the files, and saves the label as a picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Neato: [*MediaFACE II*](https://archive.org/details/manualzilla-id-6039922), manual in Portuguese, at the Internet Archive
- [TrID's list for M](https://mark0.net/soft-trid-deflist-m.html) and [for N](https://mark0.net/soft-trid-deflist-n.html)

## Samples

None recorded yet.

## Original software

- [MediaFACE 1.64 for Windows and 1.02 for the Macintosh](https://archive.org/details/mediafacev164pc_v102mac), the CD of 1998 at the Internet Archive. It was not opened for this page.

## Related formats

None known.

## Technical specification

No layout was found. The manual says that a picture is either stored whole in the document or only named by its path. The path is the normal setting.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [*MediaFACE II*](https://archive.org/details/manualzilla-id-6039922), the manual
- [TrID's list for M](https://mark0.net/soft-trid-deflist-m.html)
- [for N](https://mark0.net/soft-trid-deflist-n.html)
