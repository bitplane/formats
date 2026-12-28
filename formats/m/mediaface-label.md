---
id: mediaface-label
name: "Neato MediaFACE label"
also_known_as: ["NTF", "MFP", "NTP", "NTT"]
kinds: ["document, catalogue or container"]
extensions: ["ntf", "mfp", "ntp", "ntt"]
mime_types: []
platforms: ["Windows"]
developers: ["Neato", "Fellowes"]
first_released: "<=1998"
date_basis: "sourced limit: the CD with version 1.64, whose SETUP.EXE is of 2 July 1998"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification", "software that opens it"]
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

- [MediaFACE 1.64](https://archive.org/details/mediafacev164pc_v102mac), the CD at the Internet Archive, has templates (`.ntt`) in its folder `TEMPLATE`
- [MediaFACE image library 1.2](https://archive.org/details/media-face) (files of 1999) has more of them, in `TEMPLATE` inside `MediaFACE.iso`

## Original software

- [MediaFACE 1.64 for Windows and 1.02 for the Macintosh](https://archive.org/details/mediafacev164pc_v102mac), the CD of 1998 at the Internet Archive. Its readme says that the program was called CDFACE before.
- [MediaFACE II](https://archive.org/details/MediaFACEII) (2000)
- [MediaFACE II](https://archive.org/details/mediaface_ii) (2001)
- [MediaFACE II 2.3.1](https://archive.org/details/media-face-ii) (2001)
- [MediaFACE 4.0.1](https://archive.org/details/MediaFACE4V.4.0.1.272003) (2003)

The four later versions were not opened for this page.

## Related formats

None known.

## Technical specification

No layout was found. The manual says that a picture is either stored whole in the document or only named by its path. The path is the normal setting.

## Open questions and notes

- Two more endings are named in lists only: `.mft` for a template of a project and `.mfo` for a file saved by MediaFACE Online. No such file was found on the CD.

## Sources

- Date: [MediaFACE 1.64](https://archive.org/details/mediafacev164pc_v102mac)
- [*MediaFACE II*](https://archive.org/details/manualzilla-id-6039922), the manual
- [TrID's list for M](https://mark0.net/soft-trid-deflist-m.html)
- [for N](https://mark0.net/soft-trid-deflist-n.html)
- [MediaFACE 1.64](https://archive.org/details/mediafacev164pc_v102mac), its readme and list of files
