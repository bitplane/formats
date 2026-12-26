---
id: fireworks-png
name: "Fireworks PNG"
also_known_as: []
kinds: ["raster"]
extensions: ["png"]
mime_types: ["image/png"]
platforms: ["Windows", "Classic Mac OS"]
developers: ["Macromedia", "Adobe"]
first_released: "1998"
date_basis: "sourced"
registry_ids:
  just_solve: "Fireworks PNG"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["versions", "specification"]
---

# Fireworks PNG

The file format of Fireworks, a picture editor for web designers by Macromedia and later Adobe. A file is a normal [PNG](../p/png.md) picture, but layers, shapes and text are kept in extra private parts. Other programs show only the finished picture.

## How to recognise it

A PNG file with chunks named `prVW`, `mkBF`, `mkTS`, `mkBS` or `mkBT`.

## Versions and variants

Fireworks was sold from 1998 (version 1) to 2012 (CS6, version 12). What changed in the files was not found.

## What opens it

| Program | What it does |
|---|---|
| Fireworks | original program: reads and writes |
| any PNG reader (such as Pillow, ImageMagick, image-rs) | shows the finished picture only; skips the private chunks |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Two discussions: [any insight into the format?](https://stackoverflow.com/questions/4242402/the-fireworks-png-format-any-insight-any-libs) and [what is making my PNG so large?](https://stackoverflow.com/questions/23690745/whats-bloating-my-png)
- [Wikipedia: Adobe Fireworks](https://en.wikipedia.org/wiki/Adobe_Fireworks)
- [Reading multi-layer Fireworks PNG files without Fireworks](https://superuser.com/questions/50044/how-to-read-fireworks-png-multilayer-files-without-fireworks) (not checked: the site refuses automated readers)

## Samples

- [Firework PNG Sample Files](https://github.com/thorsted/PRONOM_Research/tree/1da3769e7a1c3596b0746edbaa9e67a271b8fd28/Submissions/Adobe%20Fireworks/Samples)

## Original software

- Fireworks, Windows and Macintosh, commercial; ended in 2013

## Related formats

- [PNG](../p/png.md): the format it is built on

## Technical specification

What the ArchiveTeam wiki says:

### File Information

Fireworks PNG files use a series of custom private undocumented chunks unique to the format. (source: <https://stackoverflow.com/questions/4242402/the-fireworks-png-format-any-insight-any-libs)> (source: <https://stackoverflow.com/questions/23690745/whats-bloating-my-png)>

#### Format Structure

Sample File and Fireworks custom chunks as reported by [pngcheck](http://www.libpng.org/pub/png/apps/pngcheck.html)

```
  chunk prVW at offset 0x00092, length 1700
    Macromedia Fireworks preview chunk (private, ancillary, unsafe to copy)
  chunk mkBF at offset 0x00742, length 72
    Macromedia Fireworks private, ancillary, unsafe-to-copy chunk
  chunk mkTS at offset 0x00796, length 36716
    Macromedia Fireworks(?) private, ancillary, unsafe-to-copy chunk
  chunk mkBS at offset 0x0970e, length 190
    Macromedia Fireworks private, ancillary, unsafe-to-copy chunk
  chunk mkBT at offset 0x097d8, length 1251
    Macromedia Fireworks private, ancillary, unsafe-to-copy chunk
  chunk mkBT at offset 0x09cc7, length 1358
    Macromedia Fireworks private, ancillary, unsafe-to-copy chunk
  chunk mkBT at offset 0x0a221, length 1145
    Macromedia Fireworks private, ancillary, unsafe-to-copy chunk
  chunk mkBT at offset 0x0a6a6, length 339
    Macromedia Fireworks private, ancillary, unsafe-to-copy chunk
  chunk mkBT at offset 0x0a805, length 695
    Macromedia Fireworks private, ancillary, unsafe-to-copy chunk
  chunk mkBT at offset 0x0aac8, length 3799
    Macromedia Fireworks private, ancillary, unsafe-to-copy chunk
  chunk mkBT at offset 0x0b9ab, length 7733
    Macromedia Fireworks private, ancillary, unsafe-to-copy chunk
  chunk mkBT at offset 0x0d7ec, length 2741
    Macromedia Fireworks private, ancillary, unsafe-to-copy chunk
  chunk mkBT at offset 0x0e2ad, length 5153
    Macromedia Fireworks private, ancillary, unsafe-to-copy chunk
  chunk mkBT at offset 0x0f6da, length 10775
    Macromedia Fireworks private, ancillary, unsafe-to-copy chunk
```

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Adobe_Fireworks>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Fireworks_PNG), CC0
- [Wikipedia: Adobe Fireworks](https://en.wikipedia.org/wiki/Adobe_Fireworks)
