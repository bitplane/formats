---
id: riff-anim-paf
name: "RIFF ANIM animation (PAF)"
also_known_as: []
kinds: ["animation"]
extensions: ["paf"]
mime_types: []
platforms: []
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "documentation", "samples", "original software", "developer", "platform"]
---

# RIFF ANIM animation (PAF)

Animations in a RIFF file of the type `ANIM`. The program behind them is not known. They have nothing to do with [Packed Animation File (PAF)](../p/packed-animation-file.md), which has the same ending.

## How to recognise it

| Offset | Value |
|---|---|
| 0 | `RIFF` |
| 4 | 4 zero bytes, where other RIFF files have their length |
| 8 | `ANIM` |
| 38 | `CODE` |

`DLTA` stands further on. This comes from a TrID definition made from 9 files.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Nothing found | the only source is the TrID definition |

## Documentation

- [TrID: `video-paf-ani`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/v/video-paf-ani.trid.xml): the first bytes
- [dexvert: `riffANIM.js`](https://github.com/Sembiance/dexvert/blob/9bf9cc42f2bd7f02c18d07bf0de8919cda49c876/src/format/video/riffANIM.js): says that at least three different formats have this start, and that a converter was begun and given up

## Samples

None recorded yet.

## Original software

The program was not found. The items of the Internet Archive were searched by title.

## Related formats

- [Packed Animation File (PAF)](../p/packed-animation-file.md): another animation with the ending `.paf`

## Technical specification

No description was found. Only the first bytes are known.

## Open questions and notes

- Three different formats may be behind this page.
- No description was found in public source code.

## Sources

- Date: no source
- [TrID: `video-paf-ani`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/v/video-paf-ani.trid.xml)
- [dexvert: `riffANIM.js`](https://github.com/Sembiance/dexvert/blob/9bf9cc42f2bd7f02c18d07bf0de8919cda49c876/src/format/video/riffANIM.js)
