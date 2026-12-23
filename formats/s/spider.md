---
id: spider
name: "SPIDER"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["spi", "spider"]
mime_types: []
platforms: []
developers: ["Joachim Frank", "Wadsworth Center"]
first_released: "~1978"
date_basis: "sourced limit: the year of the first version of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["spider"]
opened_by: "library"
status: researched
needs: []
---

# SPIDER

The image format of SPIDER, a program for pictures and 3D volumes from electron microscopes. Joachim Frank started SPIDER in 1978 at the Wadsworth Center in Albany, New York.

## How to recognise it

No signature. The numbers in the header have to fit together.

## Versions and variants

| Kind | What it holds |
|---|---|
| simple | one image or volume |
| stack | many images, each with its own header |
| indexed stack | the same, with an index |

The type number in the header also covers Fourier transforms.

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads images and stacks; writes single images |
| Bio-Formats | reads; no writing |
| abydosconvert | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Format of SPIDER 2D and 3D image files](https://github.com/spider-em/SPIDER/blob/master/docs/image_doc.html): the official description
- [SPIDER's source](https://github.com/spider-em/SPIDER)

## Samples

- [dexvert samples: spider](https://sembiance.com/fileFormatSamples/image/spider/)

## Original software

- [SPIDER releases on Zenodo](https://zenodo.org/records/2609170), from 1998 to 2019; free, for Linux; writes the format

## Related formats

None known.

## Technical specification

Everything is a 32-bit floating-point number, even the sizes. The byte order is that of the computer that wrote it. The header is at least 1024 bytes and always a whole number of lines. By number, it has the depth at 1, the height at 2, the type at 5, the width at 12 and the length of the header in bytes at 22. The pixels follow, top left first.

## Open questions and notes

- The date is when the program began. When the file format took its present shape was not found.

## Sources

- Date: <https://zenodo.org/records/2609170>
- [Bio-Formats format table](https://bio-formats.readthedocs.io/en/stable/supported-formats.html)
- [dexvert: `src/format/image/spider.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/spider.js)
- <https://github.com/spider-em/SPIDER/blob/master/docs/image_doc.html>
