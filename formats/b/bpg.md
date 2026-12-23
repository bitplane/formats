---
id: bpg
name: "BPG"
also_known_as: []
kinds: ["raster"]
extensions: ["bpg"]
mime_types: []
platforms: []
developers: []
first_released: "2014"
date_basis: "sourced"
registry_ids:
  just_solve: "BPG"
  pronom: ["fmt/687"]
  wikidata: []
  loc: []
  dexvert: ["bpg"]
opened_by: "library"
status: draft
needs: ["versions"]
---

# BPG

BPG (Better Portable Graphics) is a compressed raster graphic format, using [HEVC](https://fileformats.archiveteam.org/wiki/HEVC) to encode pictures. Animation, deep color, and metadata are supported. The format is experimental and not natively supported by browsers; a Javascript loader is available that converts BPG to [PNG](../p/png.md) for display. The bitstream format is very similar to raw HEVC.

`image/bpg` has been suggested for the MIME type, but none is formally registered.

## How to recognise it

BPG files start with the following 4-byte magic pattern: `42 50 47 fb`.

Names other tools give it: `Better Portable Graphics`, `BPG (Better Portable Graphics)`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Better Portable Graphics | not given | [fmt/687](https://pronom.nationalarchives.gov.uk/fmt/687) |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes, with conditions |
| bpgdec | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Tom's Editor](https://fileformats.archiveteam.org/wiki/Tom%27s_Editor)
- [libbpg](https://bellard.org/bpg/)
- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick)

## Documentation

- [BPG Specification](http://bellard.org/bpg/bpg_spec.txt)

### More links

- [Official format specification](https://bellard.org/bpg/bpg_spec.txt)
- [Official site](http://bellard.org/bpg/)
- [Wikipedia article](https://en.wikipedia.org/wiki/Better_Portable_Graphics)
- [BPG, a still-image format from video compression](http://lwn.net/Articles/625535/)
- [Some discussion](https://news.ycombinator.com/item?id=8704629)
- [Identification of BPG format](https://issues.apache.org/jira/browse/TIKA-1491)
- [Online demonstrator](http://xooyoozoo.github.io/yolo-octo-bugfixes/)- shows quality differences between similarly-sized images in [JPEG](../j/jpeg.md), [JP2](../j/jp2.md), [WebP](../w/webp.md) and BPG formats
- [Unofficial Github mirror](https://github.com/mirrorer/libbpg)

## Samples

- [Comparison with JPEG](http://bellard.org/bpg/lena.html) (actual BPG files: [lena_q36.bpg](http://bellard.org/bpg/lena_q36.bpg), [lena_q32.bpg](http://bellard.org/bpg/lena_q32.bpg), [lena_q28.bpg](http://bellard.org/bpg/lena_q28.bpg), [lena_q23.bpg](http://bellard.org/bpg/lena_q23.bpg))
- [Wikipedia pictures](http://bellard.org/bpg/gallery1.html) (actual BPG files: [003.bpg](http://bellard.org/bpg/003.bpg),[005.bpg](http://bellard.org/bpg/005.bpg))
- [Images with alpha channel](http://bellard.org/bpg/gallery2.html) (actual BPG files: [2.bpg](http://bellard.org/bpg/2.bpg),[2small.bpg](http://bellard.org/bpg/2small.bpg), [3.bpg](http://bellard.org/bpg/3.bpg), [5.bpg](http://bellard.org/bpg/5.bpg))
- [dexvert samples: bpg](https://sembiance.com/fileFormatSamples/image/bpg/)

## Original software

None recorded yet.

## Related formats

- [HEIF](../h/heif.md)
- [AVIF](../a/avif.md)

## Technical specification

Not written yet.

## Open questions and notes

- ImageMagick only calls the outside programs bpgdec and bpgenc

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/BPG>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BPG), CC0
- [dexvert: `src/format/image/bpg.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/bpg.js)
- [im: `config/delegates.xml.in`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/config/delegates.xml.in)
