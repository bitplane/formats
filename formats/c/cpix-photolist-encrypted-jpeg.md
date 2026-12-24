---
id: cpix-photolist-encrypted-jpeg
name: "CPix photo formats (EJPG, DualPhoto, PL, EPL, EMPO)"
also_known_as: ["Encrypted JPEG", "PhotoList", "DualPhoto"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["ejpg", "empo", "epl", "pl"]
mime_types: []
platforms: ["Windows"]
developers: ["Filefriend"]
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
needs: ["date", "specification", "reverse engineering", "samples"]
---

# CPix photo formats (EJPG, DualPhoto, PL, EPL, EMPO)

Five formats of the free Windows picture viewer CPix by Filefriend. They hold one or several JPEG pictures in one file, some of them protected with a password.

## How to recognise it

No sign for recognising them was found, apart from the endings. The descriptions name no ending for DualPhoto files.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| EJPG | One JPEG picture, encrypted | description of CPix |
| DualPhoto | Two JPEG pictures; the second is encrypted | description of CPix |
| PL | Several JPEG pictures, which the viewer can play like an animation | description of CPix |
| EPL | PL, encrypted | description of CPix |
| EMPO | A multi-picture file (MPO), encrypted | description of CPix |

## What opens it

| Program | What it does |
|---|---|
| CPix | the only program found; it also converts EJPG back to JPEG and takes the pictures out of PL and EPL |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Description of CPix 2.5.1](https://www.oldergeeks.com/downloads/file.php?id=3098), 2019: what each format holds and what the program does with it.
- [An article about CPix](https://www.ghacks.net/2020/11/13/cpix-is-a-compact-freeware-image-viewer-and-converter/), November 2020: how the formats are used, and the name of the maker.

## Samples

None recorded yet.

## Original software

- [CPix at OlderGeeks](https://www.oldergeeks.com/downloads/file.php?id=3098)

## Related formats

- [JPEG](../j/jpeg.md)
- [Multi-Picture Format](../m/multi-picture-format.md), the open format that EMPO encrypts.

## Technical specification

The layout isn't published, and no analysis was found. What is known comes from the descriptions: all five hold complete JPEG pictures, and the encrypted ones need the password that the user chose when saving.

## Open questions and notes

- How the password protects the data isn't known. A search of public code for the names found nothing.

## Sources

- Date: no source
- [Description of CPix 2.5.1](https://www.oldergeeks.com/downloads/file.php?id=3098)
- [An article about CPix](https://www.ghacks.net/2020/11/13/cpix-is-a-compact-freeware-image-viewer-and-converter/)
