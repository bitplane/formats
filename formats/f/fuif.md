---
id: fuif
name: "FUIF"
also_known_as: []
kinds: ["raster"]
extensions: ["fuif", "fuaf"]
mime_types: []
platforms: []
developers: ["Jon Sneyers", "Cloudinary"]
first_released: "2018"
date_basis: "sourced"
registry_ids:
  just_solve: "FUIF"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# FUIF

FUIF (Free Universal Image Format) is a picture format by Jon Sneyers of Cloudinary. A file can be cut short and still give a smaller version of the picture. It was never finished: its ideas went into [JPEG XL](../j/jpeg-xl.md).

## How to recognise it

The first four bytes are `FUIF`, or `FUAF` if the file has several frames.

## Versions and variants

The format was never fixed. Its author warned that files would probably not open in later versions.

## What opens it

| Program | What it does |
|---|---|
| [fuif](https://github.com/cloudinary/fuif) (C++) | the makers' own program: reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [README](https://github.com/cloudinary/fuif/blob/49ff10b50431ddbcaa70308e779c21ad0ea3a6f4/README.md): what the format is for.
- [encoding.cpp](https://github.com/cloudinary/fuif/blob/49ff10b50431ddbcaa70308e779c21ad0ea3a6f4/encoding/encoding.cpp), [transform.h](https://github.com/cloudinary/fuif/blob/49ff10b50431ddbcaa70308e779c21ad0ea3a6f4/transform/transform.h) and [image.cpp](https://github.com/cloudinary/fuif/blob/49ff10b50431ddbcaa70308e779c21ad0ea3a6f4/image/image.cpp): reader and writer of the header and the channels.

### More links

- [Introducing FUIF: Responsive Images by Design](https://cloudinary.com/blog/introducing_fuif_responsive_images_by_design)
- [FUIF: Why Do We Need a New Image File Format?](https://cloudinary.com/blog/fuif_why_do_we_need_a_new_image_file_format)
- [FUIF: Yet another image format?](https://madfileformatscience.garymcgath.com/2019/01/08/fuif/)

## Samples

None recorded yet.

## Original software

- [fuif](https://github.com/cloudinary/fuif), source code

## Related formats

- [FLIF](../f/flif.md): an earlier format by the same author
- [JPEG XL](../j/jpeg-xl.md): what it became

## Technical specification

From the makers' program, version 49ff10b of its source.

**Numbers.** Almost every number is stored with 7 bits per byte, highest group first. The top bit says that more bytes follow.

**Header**

| Field | Meaning |
| --- | --- |
| 4 bytes | `FUIF` or `FUAF` |
| number | Channels + 48, so that a picture with three channels has the character `3` here |
| number | Bits per value + 38 |
| number | Width − 1 |
| number | Height − 1; with several frames, the height of all frames together, one below the other |
| only `FUAF` | Frames − 2; divisor of the times − 1; time of the first frame, and if it isn't 0 the time of every other frame; number of repeats |
| number | Colour model, see below |
| number | How many properties of earlier channels the decision trees may use |
| 5 numbers | Sizes of the steps after which the file can be cut: a first rough picture, 1/16, 1/8, 1/4 and 1/2 of the size. Each is counted from the one before, the first from the end of this table |
| number | How many transforms follow |

**Colour model.** With one or two channels it is grey, or grey with opacity. Otherwise the number divided by 16 says what the channels are, and the lowest four bits name a profile.

| High part | Channels |
| --- | --- |
| 0 | RGB; low part 0 sRGB, 1 DCI-P3, 2 Rec. 2020, 3 Adobe RGB, 4 ProPhoto |
| 1 | CMY or CMYK |
| 2 | CIELAB, or CIEXYZ if the lowest bit is 1 |
| 4–7 | own RGB, own CMYK, own CIE colours, something else |

**Transforms.** Each begins with a number: the lowest 4 bits are its kind, the rest the count of settings that follow.

| Kind | Transform |
| --- | --- |
| 0 | YCbCr, as in JPEG |
| 1 | YCoCg |
| 2 | ICtCp, planned but not written |
| 3 | Fewer values for some channels |
| 4 | 8 × 8 cosine transform, as in JPEG |
| 5 | Quantisation |
| 6 | Palette: first channel, last channel, number of colours |
| 7 | "Squeeze": halving the picture again and again, with the differences kept |
| 8 | Repeated parts of the picture |
| 9 | Other order of the channels |
| 10 | Rounding, with the rest in a new channel |
| 11 | XYB |

The reader undoes them from the last to the first.

**Channels.** Channels can be packed one by one or in groups. A group begins with a number: bit 0 is 1 if the values are packed, bits 1–3 are the way values are predicted, the rest is how many more channels belong to the group. The smallest value follows as 1 − value; if that is 0, the smallest value is above 0 and follows as another number. Then comes the largest value minus the smallest. In a group of several channels each one then gives its own range inside this one. A channel with only one value has no further data. The others give a factor for the quantisation.

**Packing.** An arithmetic coder picks its chances with a decision tree that is stored in front of the values. The tree looks at values already read, in this channel and in earlier ones. This is the method MANIAC of [FLIF](../f/flif.md).

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/FUIF>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/FUIF), CC0
- <https://github.com/cloudinary/fuif>
- [encoding.cpp](https://github.com/cloudinary/fuif/blob/49ff10b50431ddbcaa70308e779c21ad0ea3a6f4/encoding/encoding.cpp), [transform.h](https://github.com/cloudinary/fuif/blob/49ff10b50431ddbcaa70308e779c21ad0ea3a6f4/transform/transform.h), [image.cpp](https://github.com/cloudinary/fuif/blob/49ff10b50431ddbcaa70308e779c21ad0ea3a6f4/image/image.cpp)
- [README](https://github.com/cloudinary/fuif/blob/49ff10b50431ddbcaa70308e779c21ad0ea3a6f4/README.md)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Free Universal Image Format bitmap)
