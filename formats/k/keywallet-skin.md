---
id: keywallet-skin
name: "KeyWallet skin"
also_known_as: ["KSC", "KWS"]
kinds: ["document, catalogue or container"]
extensions: ["kws", "ksc"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "<=2001"
date_basis: "sourced limit: the package at the Internet Archive"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "reverse engineering"]
---

# KeyWallet skin

A look for the window of KeyWallet, a small program for Windows that keeps passwords.

## How to recognise it

Starts with the text <code>&#123;&#123;KeyWallet_Object}}&#123;&#123;Binary}}</code>, two bytes per letter with the low byte first.

## Versions and variants

`.kws` is known from files. The ending `.ksc` is given by the makers of the viewer Konvertor. Whether it is the same format isn't known. The program's files with passwords (`.kwo`) start with the same text.

## What opens it

| Program | What it does |
|---|---|
| KeyWallet (Windows) | the program itself |
| Konvertor (Windows, closed) | reads `.ksc`, by its own list |

None of the programs was run for this page.

## Documentation

No description of the bytes was found.

- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/k/kws.trid.xml), made from 6 files
- [Konvertor's list](https://www.logipole.com/formats-g-en.htm), which names the format

## Samples

None recorded yet.

## Original software

- [KeyWallet](https://archive.org/details/tucows_194699_KeyWallet) (2001) for Windows. The package was not unpacked for this page.
- [Review at SnapFiles](https://www.snapfiles.com/get/keywallet.html), which says that the program can be used with skins or with the usual look of Windows

## Related formats

None known.

## Technical specification

| Offset | Bytes | Meaning |
|---|---|---|
| 0 | <code>&#123;&#123;KeyWallet_Object}}&#123;&#123;Binary}}</code> in UTF-16 | mark |

The word `KW_STORAGEBLE_OBJECT_FORMAT}` is found further on. The bytes after the start aren't described anywhere that was found.

## Open questions and notes

- See how the pictures are stored

## Sources

- The date: [KeyWallet](https://archive.org/details/tucows_194699_KeyWallet)
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/k/kws.trid.xml)
- [Konvertor's list](https://www.logipole.com/formats-g-en.htm)
