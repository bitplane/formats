---
id: ikura-gdl-gan-animation
name: "Ikura GDL GAN animation"
also_known_as: []
kinds: ["raster", "animation"]
extensions: ["gan"]
mime_types: []
platforms: ["Windows"]
developers: ["D.O."]
first_released: "~2000"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["ikuraGAN"]
opened_by: "open tool"
status: researched
needs: ["date", "documentation", "original software"]
---

# Ikura GDL GAN animation

Animations from IKURA GDL, a Windows engine for Japanese visual novels that was mostly used by the maker D.O. A file holds full pictures and pictures that only change some pixels of another one. There is no sound in it.

## How to recognise it

Files begin with `GANM0100`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | takes the pictures out |
| [IkuraDroid](https://github.com/VienDesuPorting/ikuradroid) | plays games of the engine on Android with the code of ViLE, and shows the animations |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

The only descriptions found are the sources of the readers:

- [GARbro, `ArcGAN.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Ikura/ArcGAN.cs)
- [ViLE, `cikura.cpp`](https://github.com/VienDesuPorting/ikuradroid/blob/aadc29bfcd84f6291e8efd69a5a72fa7e14528dd/app/src/main/jni/vile/res/converters/cikura.cpp): function `gan`

## Samples

- [dexvert samples: ikuraGAN](https://sembiance.com/fileFormatSamples/image/ikuraGAN/)

## Original software

Not found: archive.org was searched for games made with IKURA GDL, by the titles that GARbro and ikuradroid name. No game with this format is linked yet.

## Related formats

- [Ikura GDL GGD picture](../i/ikura-gdl-ggd.md), [Ikura GDL GGA picture](../i/ikura-gdl-gga.md): single pictures of the engine
- [D.O. TAN animation](../d/d-o-tan.md): another animation format of the maker

## Technical specification

All numbers have the low byte first, except where it says otherwise.

| Offset | Size | Meaning |
|---|---|---|
| 0x0000 | 8 | `GANM0100` |
| 0x000C | 4 | number of pictures |
| 0x2010 | 16 each | list of the pictures |

An entry of the list has four numbers of four bytes: the number of the picture, the number of the picture it builds on (0 = none), its place and its length.

A pixel is blue, green, red. A **full picture** is a row of pixels. When a pixel is the same as the one before it, a count follows, and the pixel is repeated count - 2 more times. The count is one byte if that is below 0x80. Else it has two bytes, high byte first, without the top bit; if the result is 0x7FFF, the count is in the next four bytes.

A **picture that builds on another** starts with the size of a list in four bytes; the size counts these four bytes too. The list has lengths, written like the counts above. They take turns: so many new pixels, so many pixels kept from the other picture, and so on. Behind the list come the new pixels, packed as in a full picture. A run can go on after a gap, and the comparison with the pixel before does so too: it uses the last new pixel, not the kept ones.

## Open questions and notes

- The width and height aren't in the file as far as the readers show. GARbro takes 800 × 600, ViLE 640 × 480.
- GARbro builds on the picture that the list names, ViLE always on the one before.
- What stands between 0x0010 and 0x2010 isn't described.

## Sources

- Date: no source
- [GARbro, `ArcGAN.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Ikura/ArcGAN.cs)
- [ViLE, `cikura.cpp`](https://github.com/VienDesuPorting/ikuradroid/blob/aadc29bfcd84f6291e8efd69a5a72fa7e14528dd/app/src/main/jni/vile/res/converters/cikura.cpp)
