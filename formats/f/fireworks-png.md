---
id: fireworks-png
name: "Fireworks PNG"
also_known_as: []
kinds: ["raster"]
extensions: ["png"]
mime_types: ["image/png"]
platforms: []
developers: []
first_released: "1998"
date_basis: "sourced"
registry_ids:
  just_solve: "Fireworks PNG"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: draft
needs: ["versions", "specification"]
---

# Fireworks PNG

Fireworks PNG is the native format used by the now discontinued Fireworks software developed by Macromedia and later Adobe. (source: <https://en.wikipedia.org/wiki/Adobe_Fireworks)> Unlike a standard PNG file, Fireworks used custom chunks to enhance the PNG format to allow for layers and multiple pages to used within the PNG structure. (source: <https://superuser.com/questions/50044/how-to-read-fireworks-png-multilayer-files-without-fireworks)>

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow | only as a PNG file; extra data may be ignored |
| ImageMagick | only as a PNG file; extra data may be ignored |
| image-rs | only as a PNG file; extra data may be ignored |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [Firework PNG Sample Files](https://github.com/thorsted/PRONOM_Research/tree/main/Submissions/Adobe%20Fireworks/Samples)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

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

- only the flattened picture
- the layers are in private chunks the libraries skip

## Sources

- Date: <https://en.wikipedia.org/wiki/Adobe_Fireworks>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Fireworks_PNG), CC0
- ::
