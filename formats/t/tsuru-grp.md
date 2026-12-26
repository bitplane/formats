---
id: tsuru-grp
name: "Tsuru picture (GRP)"
also_known_as: ["鶴", "GRP"]
kinds: ["raster"]
extensions: ["grp"]
mime_types: []
platforms: ["NEC PC-98"]
developers: ["Kanri Kogaku Kenkyusho"]
first_released: "<=1988"
date_basis: "sourced limit: LAODGRP at Vector"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software", "reverse engineering"]
---

# Tsuru picture (GRP)

Pictures of 鶴 (Tsuru, crane), a figure editor that came with 新松 (Shin-Matsu), a program by the Japanese company 管理工学研究所. Its programs 松 and 桐 use them too.

## How to recognise it

Only the ending `.grp` is known. Many other formats use it.

## Versions and variants

There is a packed kind as well. PictureFan can't read that one.

## What opens it

| Program | What it does |
|---|---|
| [PictureFan](https://iooiau.net/picturefan/help/formats.html) (Windows, closed) | reads and writes the unpacked kind, with 1 or 3 bits |
| [GCV](https://www.vector.co.jp/soft/dos/art/se003762.html) by hagemaru (PC-98; its source is offered at Vector too) | shows it, and converts it to and from ST4 and GRA |
| [LAODGRP](https://www.vector.co.jp/soft/dos/art/se003006.html) by Toshihiko Okazaki (PC-98, closed) | shows it |

## Documentation

No description was found.

- [PictureFan's list of formats](https://iooiau.net/picturefan/help/formats.html), in Japanese
- [GCV at Vector](https://www.vector.co.jp/soft/dos/art/se003762.html), in Japanese
- [LAODGRP at Vector](https://www.vector.co.jp/soft/dos/art/se003006.html), in Japanese

## Samples

None recorded yet.

## Original software

No copy was found, by the names of the program and its maker, at the Internet Archive or on the web.

## Related formats

- [QLD picture (GRA)](../q/qld-gra.md) and [Z's STAFF picture (ST4)](../z/z-s-staff-st4.md): the two other formats of GCV

## Technical specification

1 or 3 bits for each pixel, so 2 or 8 colours, by the list of PictureFan. The layout should be in the source of GCV, which is a packed file at Vector and was not opened.

## Open questions and notes

None recorded yet.

## Sources

- Date: [LAODGRP at Vector](https://www.vector.co.jp/soft/dl/dos/art/se003006.html), whose file `loadgrp.lzh` is of 4 October 1988
- [PictureFan's list of formats](https://iooiau.net/picturefan/help/formats.html)
- [GCV at Vector](https://www.vector.co.jp/soft/dos/art/se003762.html)
- [LAODGRP at Vector](https://www.vector.co.jp/soft/dos/art/se003006.html)
