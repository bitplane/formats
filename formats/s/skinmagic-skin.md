---
id: skinmagic-skin
name: "SkinMagic skin"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["smf"]
mime_types: []
platforms: ["Windows"]
developers: ["Appspeed"]
first_released: "~2002"
date_basis: "first year of the copyright on the maker's site"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification"]
---

# SkinMagic skin

A skin, that is the pictures and colours for the windows and buttons of a program. It is used by programs built with the SkinMagic Toolkit, a library for C and C++.

## How to recognise it

At offset 6 stands the text `SKINMAGIC_SKIN_FILE`, and at offset 28 `Appspeed Inc.`. This is from the TrID definition, which was made from ten files. The extension is `.smf`, which several other formats use too.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| SkinMagic Toolkit | the library that shows the skins, for Windows 98 to XP; version 2.30 came out on 15 December 2005 |

## Documentation

- [Appspeed, copy of 2006](https://web.archive.org/web/20060103050931/http://www.appspeed.com:80/): what the library does
- [TrID: SkinMagic Skin](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/smf-skinmagic.trid.xml): the texts at the start

## Samples

Ten skins lie in the top folder of [a program for card readers](https://github.com/LEOch007/mfc--Reader/tree/59b541a4918a6a5c0ac0fe4cf2dcbd9ba9743589) that uses the library, among them:

- [`x-plus.smf`](https://github.com/LEOch007/mfc--Reader/blob/59b541a4918a6a5c0ac0fe4cf2dcbd9ba9743589/x-plus.smf) (35,867 bytes); it begins as described above
- [`Devior.smf`](https://github.com/LEOch007/mfc--Reader/blob/59b541a4918a6a5c0ac0fe4cf2dcbd9ba9743589/Devior.smf) (32,214 bytes), [`Kromo.smf`](https://github.com/LEOch007/mfc--Reader/blob/59b541a4918a6a5c0ac0fe4cf2dcbd9ba9743589/Kromo.smf) (34,427 bytes) and [`corona.smf`](https://github.com/LEOch007/mfc--Reader/blob/59b541a4918a6a5c0ac0fe4cf2dcbd9ba9743589/corona.smf) (72,710 bytes)

## Original software

None recorded yet.

## Related formats

- [DrawPlus](../d/drawplus.md): another format with this extension
- [SMF (Simple Model Format of QSlim)](../s/simple-model-format-smf.md): another format with this extension

## Technical specification

Not described in the sources opened here.

## Open questions and notes

The library was not opened for this page.

## Sources

- [Appspeed, copy of 2006](https://web.archive.org/web/20060103050931/http://www.appspeed.com:80/)
- [TrID: SkinMagic Skin](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/smf-skinmagic.trid.xml)
