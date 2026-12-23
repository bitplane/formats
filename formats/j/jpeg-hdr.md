---
id: jpeg-hdr
name: "JPEG-HDR"
also_known_as: []
kinds: ["raster"]
extensions: ["jpg", "jpeg"]
mime_types: []
platforms: []
developers: ["Greg Ward", "Maryann Simmons", "BrightSide Technologies", "Dolby Laboratories"]
first_released: "2005"
date_basis: "sourced"
registry_ids:
  just_solve: "JPEG-HDR"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples"]
---

# JPEG-HDR

JPEG-HDR stores a high dynamic range picture inside an ordinary [JPEG](../j/jpeg.md). Greg Ward of BrightSide Technologies, who also wrote [Radiance](../r/radiance-hdr.md), and Maryann Simmons of Walt Disney Feature Animation made it in 2005. Dolby bought BrightSide in 2007.

Ordinary viewers show a tone-mapped picture and ignore the rest. A program that knows the format uses the extra data to get back the full range.

## How to recognise it

A normal JPEG with extra `APP11` (`FF EB`) segments. The exact text that marks them was not found.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| JPEG-HDR | 2005 | Original, first described at a colour imaging conference | [paper](http://anyhere.com/gward/papers/cic05.pdf), [Wikipedia](https://en.wikipedia.org/wiki/JPEG_XT) |
| JPEG XT Part 2 | see [JPEG XT](../j/jpeg-xt.md) | Based on it, in a new box structure but keeping text metadata | [Wikipedia](https://en.wikipedia.org/wiki/JPEG_XT) |

## What opens it

| Program | What it does |
|---|---|
| Photosphere (Greg Ward) | reads it, according to Wikipedia |
| pfstools | reads it, according to Wikipedia |
| Dolby's JPEG-HDR encoder (BSD) | writes it, according to Wikipedia |
| Pillow, ImageMagick, image-rs | only the ordinary low-range picture; the extra data is ignored |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [JPEG-HDR: A Backwards-Compatible, High Dynamic Range Extension to JPEG](http://anyhere.com/gward/papers/cic05.pdf)
- [Wikipedia article](https://en.wikipedia.org/wiki/JPEG-HDR)
- [Dolby: JPEG-HDR](http://www.dolby.com/us/en/technologies/JPEG-HDR.html)

## Samples

- [HDRI_Sample_Scene_Window_(JPEG-HDR).jpg](http://commons.wikimedia.org/wiki/File:HDRI_Sample_Scene_Window_%28JPEG-HDR%29.jpg)
- Some of the files at [Wikimedia Commons: Category:Examples of Tone-mapped HDR imaging](http://commons.wikimedia.org/wiki/Category:Examples_of_Tone-mapped_HDR_imaging)

## Original software

None recorded yet.

## Related formats

- [JPEG XT](../j/jpeg-xt.md): the later standard; its Part 2 is based on JPEG-HDR
- [Radiance HDR](../r/radiance-hdr.md): same author
- [JFIF](../j/jfif.md): the file it adds to

## Technical specification

From the [2005 paper](http://anyhere.com/gward/papers/cic05.pdf):

- The visible picture is a tone-mapped JPEG, coded as usual.
- The extra data is a "ratio image": the original brightness divided by the tone-mapped brightness, on a log scale, as an 8-bit grey JPEG. It is usually stored at reduced size, and readers scale it up again.
- Multiplying the two gives back the original. Two numbers record how much the colours were muted, so that they can be restored.
- It is split over several application segments, because each holds at most 64 KB.

## Open questions and notes

- The text header inside the APP11 segments is not described here.

## Sources

- Date: <https://en.wikipedia.org/wiki/JPEG_XT>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/JPEG-HDR), CC0
- [Ward and Simmons, 2005](http://anyhere.com/gward/papers/cic05.pdf)
