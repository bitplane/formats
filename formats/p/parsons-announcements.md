---
id: parsons-announcements
name: "Announcements card and banner"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["crd", "car", "pcd", "pcr", "ltr", "env", "pos", "ban", "cer", "bus", "bro", "cln"]
mime_types: []
platforms: ["Windows"]
developers: ["Parsons Technology"]
first_released: "1992"
date_basis: "release year on WinWorld, for version 1.0"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["specification", "software that opens it"]
---

# Announcements card and banner

Greeting cards, signs and banners made with Announcements for Windows.

## How to recognise it

From TrID's sample files. The first byte is the kind of file. ASCII `Announcements V2.0`, or `Announcements V1` in version 1, stands at offset 2.

| Ending | Kind | First byte |
|---|---|---|
| `.crd` | card | 0 |
| `.pcd` | postcard | 1 |
| `.ltr` | letterhead | 2 |
| `.env` | envelope | 3 |
| `.pos` | poster | 4; in version 1 it is 1 |
| `.ban` | banner | 5; in version 1 it is 2 |
| `.cer` | gift certificate | 6 |
| `.bus` | business card | 7 |

## Versions and variants

- **1.0** is of 1992, for Windows 3.0.
- **2.0** has more kinds of document.
- **5.0**, the Deluxe Edition, is of 1996. Its disc has other endings beside the old ones: `.car` and `.pcr`, which by their names are cards and postcards, `.bro` for brochures and `.cln` for calendars. Whether these files begin in the same way isn't known.

## What opens it

| Program | What it does |
|---|---|
| Announcements | makes and opens the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [TrID's list](https://mark0.net/soft-trid-deflist.html)

## Samples

- Folder `DOCUMENT` on the disc of [Deluxe Edition Announcements 5.0](https://archive.org/details/announcements_202401): 431 documents, among them 116 `.car`, 98 `.pos`, 45 `.ltr`, 31 `.bus` and 29 `.ban`

## Original software

- [WinWorld: Announcements 1.0](https://winworldpc.com/product/announcements) of 1992
- [Deluxe Edition Announcements 5.0](https://archive.org/details/announcements_202401) of 1996, disc image

None of them was opened for this page.

## Related formats

None known.

## Technical specification

No layout was found.

## Open questions and notes

None recorded yet.

## Sources

- [TrID's list](https://mark0.net/soft-trid-deflist.html)
- [WinWorld: Announcements 1.0](https://winworldpc.com/product/announcements)
- [Deluxe Edition Announcements 5.0](https://archive.org/details/announcements_202401): its list of files
