---
id: iptc-naa-newsphoto-image
name: "IPTC / NAA newsphoto image"
also_known_as: []
kinds: ["raster"]
extensions: ["iim"]
mime_types: []
platforms: []
developers: ["IPTC", "Newspaper Association of America"]
first_released: "~1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples"]
---

# IPTC / NAA newsphoto image

A format in which news agencies sent photos to newspapers. The picture and the words about it are in one list of numbered fields. The words part, IIM, is still used inside JPEG photos today.

## How to recognise it

Every field begins with the byte `1C`. Extension `.iim`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| Pillow | limited: plain or JPEG pictures, in grey or colour |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wikipedia: IIM](https://en.wikipedia.org/wiki/IPTC_Information_Interchange_Model)

## Samples

None recorded yet.

## Original software

There is no original program: the format was agreed between news organisations for sending photos.

## Related formats

None recorded yet.

## Technical specification

From Pillow: each field has the byte `1C`, two bytes with its number, and its length. Field 3:20 is the width, 3:30 the height, 3:60 the kind of colours and 3:120 the packing. The picture is in one or more fields with the number 8:10.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Wikipedia: IPTC Information Interchange Model](https://en.wikipedia.org/wiki/IPTC_Information_Interchange_Model)
- [Pillow: `src/PIL/IptcImagePlugin.py`](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/IptcImagePlugin.py)
