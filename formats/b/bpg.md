---
id: bpg
name: "BPG"
also_known_as: ["Better Portable Graphics"]
kinds: ["raster"]
extensions: ["bpg"]
mime_types: ["image/bpg"]
platforms: []
developers: ["Fabrice Bellard"]
first_released: "2014"
date_basis: "sourced"
registry_ids:
  just_solve: "BPG"
  pronom: ["fmt/687"]
  wikidata: []
  loc: []
  dexvert: ["bpg"]
opened_by: "library"
status: researched
needs: []
---

# BPG

BPG (Better Portable Graphics) is a compressed raster graphic format, using [HEVC](https://fileformats.archiveteam.org/wiki/HEVC) to encode pictures. Animation, deep color, and metadata are supported. The format is experimental and not natively supported by browsers; a Javascript loader is available that converts BPG to [PNG](../p/png.md) for display. The bitstream format is very similar to raw HEVC.

`image/bpg` has been suggested for the MIME type, but none is formally registered.

## How to recognise it

The file starts `42 50 47 FB`. The extension is `.bpg`. The type `image/bpg` is in use but not registered.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 0.9.5 | 2015 | The version that the specification describes | [specification](https://bellard.org/bpg/bpg_spec.txt) |
| 0.9.8 | 21 April 2018 | The last release of the software | [bellard.org](https://bellard.org/bpg/) |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes, with conditions |
| bpgdec | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [Tom's Editor](https://fileformats.archiveteam.org/wiki/Tom%27s_Editor)
- [libbpg](https://bellard.org/bpg/)

## Documentation

- [BPG specification](https://bellard.org/bpg/bpg_spec.txt), version 0.9.5
- [BPG Image format](https://bellard.org/bpg/), the author's page
### More links
- [Wikipedia: Better Portable Graphics](https://en.wikipedia.org/wiki/Better_Portable_Graphics)
- [BPG, a still-image format from video compression](http://lwn.net/Articles/625535/)
- [Unofficial copy of the source](https://github.com/mirrorer/libbpg)
- [Apache Tika issue 1491](https://issues.apache.org/jira/browse/TIKA-1491) (not checked: the site refuses automated readers)

## Samples

- [Comparison with JPEG](http://bellard.org/bpg/lena.html) (actual BPG files: [lena_q36.bpg](http://bellard.org/bpg/lena_q36.bpg), [lena_q32.bpg](http://bellard.org/bpg/lena_q32.bpg), [lena_q28.bpg](http://bellard.org/bpg/lena_q28.bpg), [lena_q23.bpg](http://bellard.org/bpg/lena_q23.bpg))
- [Wikipedia pictures](http://bellard.org/bpg/gallery1.html) (actual BPG files: [003.bpg](http://bellard.org/bpg/003.bpg),[005.bpg](http://bellard.org/bpg/005.bpg))
- [Images with alpha channel](http://bellard.org/bpg/gallery2.html) (actual BPG files: [2.bpg](http://bellard.org/bpg/2.bpg),[2small.bpg](http://bellard.org/bpg/2small.bpg), [3.bpg](http://bellard.org/bpg/3.bpg), [5.bpg](http://bellard.org/bpg/5.bpg))
- [dexvert samples: bpg](https://sembiance.com/fileFormatSamples/image/bpg/)

## Original software

- [libbpg](https://bellard.org/bpg/) by Fabrice Bellard: open source, for Linux, Windows and Mac; `bpgenc` writes and `bpgdec` reads the format, and `bpgview` shows it

## Related formats

- [HEIF](../h/heif.md)
- [AVIF](../a/avif.md)

## Technical specification

From the specification. After the signature come the kind of colour (3 bits) and transparency (1 bit), the bit depth less 8 (4 bits), the colour space (4 bits) and four flags, among them one for animation. The flags are, from the highest bit: extra parts, second bit for transparency, smaller range of values, animation. The kind of colour is 0 grey, 1 and 4 4:2:0, 2 and 5 4:2:2, 3 4:4:4. With the first transparency bit there is an alpha picture; if only the second is set, the fourth picture is the black of CMYK, inverted. The width, the height and the length of the data follow as numbers of varying size: 7 bits per byte, the highest bits first, and the top bit says that more follows. Then come optional extra parts (EXIF, colour profile, XMP, settings for an animation) and the HEVC data, whose headers are shortened. A component can have 8 to 14 bits. The loss-free kind uses the same layout.

## Open questions and notes

- ImageMagick only calls the outside programs bpgdec and bpgenc

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/BPG>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BPG), CC0
- [dexvert: `src/format/image/bpg.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/bpg.js)
- [im: `config/delegates.xml.in`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/config/delegates.xml.in)
- [BPG specification](https://bellard.org/bpg/bpg_spec.txt)
