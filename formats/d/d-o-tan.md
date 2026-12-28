---
id: d-o-tan
name: "D.O. TAN animation"
also_known_as: ["TAN"]
kinds: ["animation", "raster"]
extensions: ["tan"]
mime_types: []
platforms: ["Windows"]
developers: ["D.O."]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# D.O. TAN animation

An animation with 256 colours from games of the Japanese maker D.O. Each picture changes the one before it.

## How to recognise it

There is no signature; GARbro goes by the ending.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the pictures one by one |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageTAN.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Ikura/ImageTAN.cs) and [`ArcTAN.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Ikura/ArcTAN.cs). A search of public code found no other reader

## Samples

None recorded yet.

## Original software

- [Zatsuon Ryouiki](https://archive.org/details/zathuonryoiki-win), D.O., January 1996, the CD for Windows 95. Whether it holds pictures of this kind was not checked

It was not opened for this page.

## Related formats

- [D.O. GGS and GGA pictures](../d/d-o-ggs.md): single pictures with the same codes
- [Ikura GDL GAN animation](../i/ikura-gdl-gan-animation.md): the animation format of the later engine

## Technical specification

All numbers have the low byte first.

1. A count in two bytes, then four bytes for each item. GARbro skips this list; its meaning isn't known.
2. Width and height, two bytes each.
3. The palette: 256 colours of blue, green, red and an unused byte.
4. The count of pictures in two bytes, then the place of each in four bytes, counted from the end of this list.
5. The packed pictures.

A pixel is the number of its colour, top row first. The first picture starts from an empty one, each other from the picture before it.

| Code | Then follow | Meaning |
|---|---|---|
| 0 | count, value | repeat the value |
| 1 | count, distance | copy from so many bytes back (1 is the byte just before) |
| 2 | count, distance in 2 bytes | the same |
| 3 | count | skip: these pixels stay as they were |
| 4 | count in 2 bytes | the same |
| 5 to 255 | (code - 4) bytes | plain pixels |

## Open questions and notes

- GARbro also has a place for a kind with 24 bits per pixel, but no code for it.

## Sources

- Date: no source
- [GARbro, `ImageTAN.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Ikura/ImageTAN.cs)
- [`ArcTAN.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Ikura/ArcTAN.cs)
