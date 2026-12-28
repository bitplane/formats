---
id: timeline-maker
name: "Timeline Maker timeline"
also_known_as: ["Timeline Maker Pro", "Timeline Maker Student"]
kinds: ["vector", "document, catalogue or container"]
extensions: ["tlm", "tlmp", "tlm3", "tlm4", "tlmz"]
mime_types: []
platforms: ["Windows"]
developers: ["Progeny Software"]
first_released: "2002"
date_basis: "Just Solve the File Format Problem"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["MIME type", "reverse engineering"]
---

# Timeline Maker timeline

Timelines of Timeline Maker, a program by Progeny Software that turns lists of dated events into charts. A file holds the events and how the charts look. Pictures and documents that belong to the events stay outside, unless the timeline is packed into a `.tlmz` file.

## How to recognise it

The file starts with 32 letters and digits, a long hexadecimal number written as text:

| Start | Files |
|---|---|
| `B7D0BD924A584248A775ACA712FC4084` | the ordinary files of versions 2, 3 and 4 |
| `06350501850F4926987292C87C53AD7F` | a file saved for the student version by a later version |

By TrID's list, files of versions 3 and 4 also hold the text "Created with Timeline Maker Pro v3." or "v4" (TrID ignores the case of the letters).

## Versions and variants

| Ending | What it is |
|---|---|
| `.tlm` | first versions, and Timeline Maker Student |
| `.tlmp` | Timeline Maker Pro; still the ending of new files in the manual of version 3.1 |
| `.tlm3` | Timeline Maker Pro 3 |
| `.tlm4` | Timeline Maker Pro 4 |
| `.tlmz` | a ZIP archive with the timeline and all files linked to it |

## What opens it

| Program | What it does |
|---|---|
| Timeline Maker Pro 4 (Windows, closed) | the maker's own program; it opens all five endings |
| Timeline Maker Viewer (Windows, closed) | shows files of version 4 or newer, free |

## Documentation

- [Timeline Maker](http://fileformats.archiveteam.org/wiki/Timeline_Maker) at Just Solve the File Format Problem
- [Timeline Maker Document](https://www.nationalarchives.gov.uk/PRONOM/fmt/1487) at PRONOM, with both signatures
- [User manual of version 3.1](https://timelinemaker.com/manual/timeline-maker-pro-v3.1-user-manual.pdf)
- [User manual of version 4.2](https://www.timelinemaker.com/manual/timeline-maker-pro-v4-2-user-manual.pdf)
- [TrID's definition of version 3](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/t/tlm3.trid.xml), from 4 files
- [TrID's definition of version 4](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/t/tlm4.trid.xml), from 4 files
- [TrID's definition of the packed file](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/t/tlmz-v4.trid.xml), from 5 files

## Samples

- [Free timeline files](https://web.archive.org/web/20041204030322/http://timelinemaker.com/timelines.html) of the maker, 2004, in the Wayback Machine: `.tlm` files about world history, disasters and other subjects. They were not opened for this page

## Original software

- [Trial of Timeline Maker Pro](https://timelinemaker.com/products/timeline-maker-pro/download/), 14 days, for a name and an email address
- [Timeline Maker Viewer](https://timelinemaker.com/products/timeline-maker-viewer/), free

Neither was opened for this page.

## Related formats

None known.

## Technical specification

The layout after the first 32 characters isn't known. The `.tlmz` file is an ordinary ZIP archive, so the pictures and documents in it can be taken out with any ZIP program.

The program can export the data alone as text (`.txt`, `.csv`).

## Open questions and notes

None recorded yet.

## Sources

- Date: [Timeline Maker](http://fileformats.archiveteam.org/wiki/Timeline_Maker) at Just Solve
- [Timeline Maker Document](https://www.nationalarchives.gov.uk/PRONOM/fmt/1487)
- [User manual of version 3.1](https://timelinemaker.com/manual/timeline-maker-pro-v3.1-user-manual.pdf)
- [User manual of version 4.2](https://www.timelinemaker.com/manual/timeline-maker-pro-v4-2-user-manual.pdf)
- [TrID's definition of version 3](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/t/tlm3.trid.xml)
- [TrID's definition of version 4](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/t/tlm4.trid.xml)
- [TrID's definition of the packed file](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/t/tlmz-v4.trid.xml)
