---
id: seraphim-picture
name: "Seraphim picture (CF, CT, CB, CX)"
also_known_as: ["Seraph CF", "Selaphim picture"]
kinds: ["raster"]
extensions: ["cts", "cb", "clb", "cf"]
mime_types: []
platforms: ["Windows"]
developers: ["Assemblage"]
first_released: "<=2007"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation", "original software"]
---

# Seraphim picture (CF, CT, CB, CX)

A family of packed pictures of the Japanese visual novel engine Seraphim, also written Seraph and Selaphim. The second letter of the file's first two gives the kind of colours.

## How to recognise it

The file starts with `CF`, `CT`, `CB` or `CX`. In CF, CT and CX the number at 0x0C plus 16 is not more than the length of the file. In CB the number at 0x02 is 256 or less.

## Versions and variants

| First bytes | Colours |
|---|---|
| `CB` | up to 256 colours with a palette |
| `CF` | 24-bit |
| `CT` | 24-bit, then a packed alpha channel |
| `CX` | 32-bit with alpha |

VisualNoveltools names a further kind `CC`, but its program reads only CF. Pictures with several frames start with `CP`: see [Seraphim CP picture with several frames](../s/seraphim-cp3.md).

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows CF, CT, CB and CX |
| [VisualNoveltools, `cf_decode.py`](https://github.com/yy487/VisualNoveltools/blob/d5df8524610d11c08ee8f5c4aa42a7e8772d8fd9/Seraph%20DAT/common/cf_decode.py) | turns CF into PNG or BMP |
| [asmodean's exutsudat](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/exutsudat.html) | unpacks the archives and turns CF and CX into BMP; it came with its source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageSeraph.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Seraphim/ImageSeraph.cs): all four kinds
- [VisualNoveltools, `cf_decode.py`](https://github.com/yy487/VisualNoveltools/blob/d5df8524610d11c08ee8f5c4aa42a7e8772d8fd9/Seraph%20DAT/common/cf_decode.py): CF, with a description of the header and the packing
- [asmodean's page on exutsudat](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/exutsudat.html): the date of the tool and the products it was made for

## Samples

None recorded yet.

## Original software

Not found. The titles and makers on archive.org have no copy of the games that the tools name: Trouble Outsiders (Petit, 1996), Happening Journey (Euphony Production, 1998) and Utsusemi ni Fureru Mono (Carmine, 2007).

## Related formats

- [Seraphim CP picture with several frames](../s/seraphim-cp3.md): pictures with several frames from the same engine

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 2 | `CF`, `CT`, `CB` or `CX` |
| 0x02 | 2 | CB: number of colours. Others: not known, perhaps a version |
| 0x04 | 2 | x position, signed |
| 0x06 | 2 | y position, signed |
| 0x08 | 2 | width |
| 0x0A | 2 | height |
| 0x0C | 4 | length of the packed data |
| 0x10 | | CB: palette, 3 bytes per colour (red, green, blue). Then the packed data |

After unpacking there are 1 (CB), 3 (CF, CT) or 4 (CX) bytes per pixel, blue first, with no padding.

Colour data is packed as a list of commands. The first byte, seen as bits:

| First byte | Next | Meaning |
|---|---|---|
| `00nnnnnn` | n + 1 bytes | copy these bytes |
| `01nnnnnn` | 1 byte | repeat it n + 2 times |
| `1000nnnn` | low byte of n, 1 byte | repeat the last one n + 2 times |
| `10kknnnn` | low byte of n | copy n + 1 bytes from 1, 2 or 4 rows above, for kk = 1, 2, 3 |
| `1100snnn` | low byte of n, then 1 pixel (s = 0) or 2 pixels (s = 1) | write the pixels, then repeat them n + 1 times |
| `1101dddd` | low byte of d, 1 byte n | copy n + 1 pixels from d + 1 pixels back |
| `1110dddd` | low byte of d, 1 byte n | copy n + 1 bytes from d + 1 bytes back |
| `1111....` | | not allowed |

CB and the alpha channel of CT use the same list with two changes. `110ssnnn` writes a group of 2, 4, 8 or 16 bytes and repeats it n + 1 times; and `1110` copies n + 1 bytes from d + 1 bytes back, as above. `1111` isn't allowed here either. No separate window is used: distances count back from the place being written.

In CT the alpha data starts at 0x14 plus the length at 0x0C; the four bytes before it aren't explained. Its values go from 0 to 100, where 0 is solid and 100 is clear: alpha = 255 - value x 255 / 100.

## Open questions and notes

- The readers don't agree on the order of the rows. GARbro turns CF, CT, CB and CX over, as if the bottom row came first; VisualNoveltools, which was made for one game, says the top row comes first.
- The year is from the page on exutsudat, dated 28 October 2007. The plug-in for Crass names the copyright holder "Assemblage Corporation / A.Sumeragi&Fantom"; it handles only the archives.

## Sources

- [Crass, `Seraphim.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/Seraphim/Seraphim.cpp): the name of the maker
- [GARbro, `ImageSeraph.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Seraphim/ImageSeraph.cs)
- [VisualNoveltools, `cf_decode.py`](https://github.com/yy487/VisualNoveltools/blob/d5df8524610d11c08ee8f5c4aa42a7e8772d8fd9/Seraph%20DAT/common/cf_decode.py)
- [asmodean's page on exutsudat](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/exutsudat.html)
