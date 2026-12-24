---
id: mixed-raster-content-t44
name: "Mixed Raster Content (ITU-T T.44)"
also_known_as: ["MRC", "ISO/IEC 16485", "LEAD MRC"]
kinds: ["raster"]
extensions: [".mrc"]
mime_types: ["image/mrc"]
platforms: []
developers: ["ITU-T", "ISO/IEC"]
first_released: "1999"
date_basis: "first edition of T.44, April 1999"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "software that opens it"]
---

# Mixed Raster Content (ITU-T T.44)

A page of a colour scan, split into layers. A black and white mask with a high resolution keeps the shape of the letters. Colour layers with a lower resolution keep the paper and the ink. Each layer has the compression that suits it. T.44 was made for colour fax.

LEAD Technologies sells a toolkit that writes this format and also a variant of its own, "LEAD MRC". The layout of the variant was looked for and not found.

## How to recognise it

The page starts with `FF D8 FF ED`, a 16-bit length and `4D 52 43 00` ("MRC" and a zero). A JPEG file also starts with `FF D8`.

## Versions and variants

| Mode | What it adds |
|---|---|
| 1 | up to three layers: background, mask, foreground |
| 2 | a header for each layer |
| 3 | more than three layers |
| 4 | shared data, JBIG2 masks and lists of letter colours |

ISO/IEC 16485:2000 is the ISO edition. The second ITU edition is from January 2005.

## What opens it

| Program | What it does |
|---|---|
| LEADTOOLS | its list of version 14 has "MRC", "LEAD MRC" and PDF with MRC |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ITU-T T.44, January 2005](https://www.itu.int/rec/T-REC-T.44-200501-I/en), free PDF
- [Wikipedia: Mixed raster content](https://en.wikipedia.org/wiki/Mixed_raster_content)
- [Formats of LEADTOOLS 14](https://www.leadtools.com/help/leadtools/v14/maincom/DLLAUX/18Summary.htm)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [JPM](../j/jpm.md): the same idea in the JPEG 2000 family
- [TIFF-FX](../t/tiff-fx.md): colour fax in TIFF, with a profile for MRC
- [DjVu](../d/djvu.md): also a mask with two colour layers

## Technical specification

From ITU-T T.44 (2005). Numbers are big-endian and unsigned. Bits are read from the highest bit down.

**Marker segments.** Each is `FF ED`, a 16-bit length, the letters "MRC", one byte with the type, then the data. The length counts itself but not `FF ED`. If the length is 0, a 32-bit length follows the type byte. Skip optional segments that you do not know.

**Order in a page**

1. `FF D8`
2. page segment (type 0)
3. `FF D9`
4. optional segments (types 9 to 11)
5. stripes, from top to bottom: a stripe segment (type 1), then the layers
6. `FF D9 FF D9`

**Page segment (type 0)**

| Size | Contents |
|---|---|
| 1 | version; 2 in the main text, 0 in Annex A |
| 1 | mode, 1 to 4 |
| 1 or more | mask coders, one bit each |
| 1 or more | image coders, one bit each |
| 2 | mask resolution in dots per 25.4 mm; 200 is the basic value |
| 4 | page width in mask pixels |

| Bit | Mask coder | Image coder |
|---|---|---|
| 0 | T.4 one-dimensional | JPEG, LAB |
| 1 | T.4 two-dimensional | JBIG with T.43, LAB |
| 2 | T.6 | T.45 run-lengths, LAB |
| 3 | JBIG with T.85 | JPEG, YCC |
| 4 | JBIG2 | JBIG with T.43, YCC |
| 5 | | T.45 run-lengths, YCC |
| 7 | another byte follows | another byte follows |

Mode 1 cannot use JBIG2 or T.45.

**Stripe segment (type 1) in mode 1**

| Size | Contents |
|---|---|
| 1 or more | layers present: bit 0 background, bit 1 mask, bit 2 foreground, bits 3 to 6 layers 4 to 7, bit 7 another byte |
| 3 | base colour of the background |
| 3 | base colour of the foreground |
| 4, 4 | background offset, across and down, in mask pixels from the top left of the stripe |
| 4, 4 | foreground offset, the same way |
| 4 | height of the stripe in mask pixels |
| 4 | bytes of mask data; 0 = no mask data |

The data follow in the order mask, background, foreground. A page with only a background has a mask that counts as all 0. A page with only a foreground has one that counts as all 1.

**Modes 2 and 3.** The stripe segment has only the first field, the layers present. The order is layer 2 (the mask), 1, 3, 4 and so on. Each layer has a layer segment (type 2), perhaps segments for its coder (types 12 to 254), an end segment (type 255) with the 32-bit number of data bytes, and then the data. The length field of the end segment does not count the data.

| Size | Layer segment (type 2) |
|---|---|
| 1 | layer number; odd = picture, even = mask |
| 2 or more | first byte: bit 0 = there is data, bit 1 = 0 for a mask coder and 1 for an image coder. Next bytes: the coder's bit, as in the table above |
| 2 | resolution |
| 4, 4 | width and height |
| 3 | base colour; 0 for masks |
| 4, 4 | offset, across and down |

The height of the first layer is the height of the stripe.

**Mode 4** adds these segments:

| Type | Data |
|---|---|
| 3 | make shared data: 32-bit number, 1 byte scope (0 document, 1 page, 2 stripe, 3 layer), the data |
| 4 | use shared data: 1 byte (bit 0 use, bit 1 forget), 16-bit count, the 32-bit numbers |
| 12 | JBIG2 mask: bits 0 to 2 = fax profile 1 to 3 of T.89, bit 6 = the foreground is a list of colours |
| 13 | what T.45 colours mean: 0 LAB 8 bits, 1 LAB 12 bits, 2 YCC 8 bits, 3 YCC 12 bits, 16 RGB 1 bit each, 17 CMY 1 bit each, 18 CMYK 1 bit each, 32 palette LAB, 33 palette YCC |

With bit 6 set, the foreground has one colour for each letter of the JBIG2 mask, in the same order. Later letters are drawn over earlier ones.

**Colours.** The colour space is LAB, or YCC if the image coder uses it.

| Base colour | LAB | YCC |
|---|---|---|
| background, white | FF 80 60 | FF 80 80 |
| foreground, black | 00 80 60 | 00 80 80 |

The main text prints `FF 80 80` for black in YCC, which is white. Annex A has `00 80 80`.

A segment of type 10 (LAB) or 9 (YCC) changes the range. It has three pairs of signed 16-bit numbers P and Q. The stored byte is 255 / Q × value + P. In type 9, Q is 1000 times the range. A segment of type 11 has four bytes for the light source: `00 44 35 30` is D50, the default for LAB.

**Putting the layers together.** Start with layer 1. Where it has no pixel, use its base colour. Then take each mask with the picture layer above it. Where the mask is 1, show that picture or its base colour. Where it is 0, keep what is below. The resolution of a picture layer must divide the mask resolution without a rest.

## Open questions and notes

Whether real files end in `.mrc` was not checked. The ending comes from the name list that led to this page.

## Sources

- [ITU-T T.44, January 2005](https://www.itu.int/rec/T-REC-T.44-200501-I/en)
- [Wikipedia: Mixed raster content](https://en.wikipedia.org/wiki/Mixed_raster_content)
- [Formats of LEADTOOLS 14](https://www.leadtools.com/help/leadtools/v14/maincom/DLLAUX/18Summary.htm)
