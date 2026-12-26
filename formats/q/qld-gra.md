---
id: qld-gra
name: "QLD picture (GRA)"
also_known_as: ["QLD", "GRA"]
kinds: ["raster"]
extensions: ["gra"]
mime_types: []
platforms: ["NEC PC-98"]
developers: []
first_released: "<=1990"
date_basis: "sourced limit: GCV at Vector"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "reverse engineering"]
---

# QLD picture (GRA)

Pictures in the 8 plain colours of the PC-98, NEC's Japanese computer. They were passed around in the QLD group of the online service PC-VAN. The maker signed as 魔女 (witch).

## How to recognise it

Only the ending `.gra` is known. Many other formats use it.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [PictureFan](https://iooiau.net/picturefan/help/formats.html) (Windows, closed) | reads it; doesn't write it |
| [GCV](https://www.vector.co.jp/soft/dos/art/se003762.html) by hagemaru (PC-98; its source is offered at Vector too) | shows it, and converts it to and from ST4 and GRP |

## Documentation

No description was found.

- [PictureFan's list of formats](https://iooiau.net/picturefan/help/formats.html), in Japanese
- [GCV at Vector](https://www.vector.co.jp/soft/dos/art/se003762.html), in Japanese

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Z's STAFF picture (ST4)](../z/z-s-staff-st4.md) and [Tsuru picture (GRP)](../t/tsuru-grp.md): the two other formats of GCV
- [Q0](../q/q0.md): a full-colour format from the same group
- [Tiare GRA](../t/tiare-gra.md): a game format with the same ending, not related

## Technical specification

8 colours, by the list of PictureFan. The layout should be in the source of GCV, which is a packed file at Vector and was not opened.

## Open questions and notes

None recorded yet.

## Sources

- Date: [GCV 0.2 at Vector](https://www.vector.co.jp/soft/dl/dos/art/se003762.html), whose file `gcv02.lzh` is of 23 February 1990
- [PictureFan's list of formats](https://iooiau.net/picturefan/help/formats.html)
- [GCV at Vector](https://www.vector.co.jp/soft/dos/art/se003762.html)
