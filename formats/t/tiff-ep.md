---
id: tiff-ep
name: "TIFF/EP"
also_known_as: []
kinds: ["camera raw"]
extensions: ["tiff", "tif"]
mime_types: []
platforms: []
developers: ["ISO"]
first_released: "2001"
date_basis: "sourced"
registry_ids:
  just_solve: "TIFF/EP"
  pronom: ["fmt/154"]
  wikidata: []
  loc: ["fdd000073"]
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples"]
---

# TIFF/EP

TIFF/EP (also spelled TIFF-EP) is a subtype of [TIFF](../t/tiff.md) developed as an ISO standard for electronic photography. It is standardized by ISO 12234-2, titled "Electronic still-picture imaging – Removable memory – Part 2: TIFF/EP image data format." TIFF/EP is based on a subset of [TIFF](../t/tiff.md) and a subset of the JEITA [Exif](https://fileformats.archiveteam.org/wiki/Exif) standard, with some differences and extensions. The 2001 standard has not been adopted per se by most camera manufacturers, although some proprietary raw formats and the [DNG](../d/dng.md) format claim to be compatible with TIFF/EP.

## How to recognise it

TIFF tag 37398 ("TIFF/EPStandardID") is present. However, most files containing this tag would be better identified as [DNG](../d/dng.md), or one of a number of other [digital negative formats](https://fileformats.archiveteam.org/wiki/Cameras_and_Digital_Image_Sensors).

## Versions and variants

There is one published version, ISO 12234-2:2001. A draft came out in 1998. PRONOM has one entry, [fmt/154](https://pronom.nationalarchives.gov.uk/fmt/154).

## What opens it

| Program | What it does |
|---|---|
| Pillow | only as a TIFF file; extra data may be ignored |
| ImageMagick | only as a TIFF file; extra data may be ignored |
| image-rs | only as a TIFF file; extra data may be ignored |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Library of Congress: TIFF/EP](https://www.loc.gov/preservation/digital/formats/fdd/fdd000073.shtml)
- [ISO catalogue entry](http://www.iso.org/iso/iso_catalogue/catalogue_tc/catalogue_detail.htm?csnumber=29377) (not checked: the site refuses automated readers)
- [Barry Pearson: downloads](http://www.barrypearson.co.uk/top2009/downloads.htm) (not checked: the site refuses automated readers)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [TIFF](../t/tiff.md)
- [DNG](../d/dng.md): based on it

## Technical specification

The file has the same header as TIFF. Tag 37398, which every file must have, gives the number of the standard.

## Open questions and notes

- through TIFF the first picture opens
- the raw sensor data needs a camera raw reader

## Sources

- Date: <https://www.wikidata.org/wiki/Q7670377>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/TIFF/EP), CC0
- <https://en.wikipedia.org/wiki/TIFF/EP>
- <https://www.loc.gov/preservation/digital/formats/fdd/fdd000073.shtml>
