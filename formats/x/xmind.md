---
id: xmind
name: "XMind workbook (XMIND)"
also_known_as: ["XMind mind map"]
kinds: ["vector", "document, catalogue or container"]
extensions: ["xmind", "xmt"]
mime_types: []
platforms: ["Windows", "macOS", "Linux", "iOS", "Android"]
developers: ["XMind Ltd."]
first_released: "2007"
date_basis: "sourced: [Wikipedia on XMind](https://en.wikipedia.org/wiki/XMind), first version of the program, January 2007"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["specification", "samples"]
---

# XMind workbook (XMIND)

Mind maps and similar charts made with XMind. The file is a ZIP file. The map inside was first written as XML and is now written as JSON.

## How to recognise it

A ZIP file (`PK 03 04`) that holds `content.xml`, `content.json` or both.

## Versions and variants

| Generation | Inside |
|---|---|
| up to XMind 8 (2016) | `content.xml`, `META-INF/manifest.xml` |
| newer | `content.json`, `metadata.json`, `manifest.json` |

`.xmt` is listed as the ending of templates. No such file was seen.

## What opens it

| Program | What it does |
|---|---|
| xmind-sdk-js | JavaScript library from the makers; writes the files |
| xminder | open source add-on for Obsidian; reads both generations |
| xmind-generator | open source; writes files for XMind 8 |
| XMind (closed; the core of version 3 was opened in 2008) | the original program |

## Documentation

- [xmind-sdk-js](https://github.com/xmindltd/xmind-sdk-js/tree/d35e820a2d09995c69bbb452d4edc42b09a13946): the makers' library
- [xminder](https://github.com/shouyu2008/obsidian-xminder/blob/28123cc411cf4f0b349fe1734721a140861de5fb/README.md): lists the parts of the ZIP file
- [xmind-generator](https://github.com/LEE-Gen-Chen/xmind-generator/tree/b490effb1b8b66c85db19600474ca4020b5b17a6): parts of a file for XMind 8
- [Wikipedia, XMind](https://en.wikipedia.org/wiki/XMind)
- [TrID, list of file types](https://mark0.net/soft-trid-deflist-x.html)

## Samples

None recorded yet.

## Original software

- [XMind Pro 3.2.2](https://archive.org/details/xmind-pro-3.2.2)

It was not opened for this page.

## Related formats

- [MindManager map (MMAP, MMP)](../m/mindmanager.md), [SimpleMind mind map (SMMX)](../s/simplemind.md), [MindView and OpenMind map (MVDX, MVD, OMP)](../m/mindview.md) and [iMindMap map (IMX)](../i/imindmap.md) are maps of rival programs

## Technical specification

- `content.json` or `content.xml` holds the sheets and topics.
- `Thumbnails/` holds a small picture of the map.
- `resources/` holds the pictures and files that were put in.
- In files for XMind 8, `META-INF/styles.xml` holds the looks.

## Open questions and notes

None recorded yet.

## Sources

- [xmind-sdk-js](https://github.com/xmindltd/xmind-sdk-js/tree/d35e820a2d09995c69bbb452d4edc42b09a13946)
- [xminder](https://github.com/shouyu2008/obsidian-xminder/blob/28123cc411cf4f0b349fe1734721a140861de5fb/README.md)
- [xmind-generator](https://github.com/LEE-Gen-Chen/xmind-generator/tree/b490effb1b8b66c85db19600474ca4020b5b17a6)
- [Wikipedia, XMind](https://en.wikipedia.org/wiki/XMind)
- [TrID, list of file types](https://mark0.net/soft-trid-deflist-x.html)
