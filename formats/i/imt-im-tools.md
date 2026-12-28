---
id: imt-im-tools
name: "IMT (IM Tools)"
also_known_as: []
kinds: ["raster"]
extensions: ["imt"]
mime_types: []
platforms: []
developers: []
first_released: "~1993"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples", "original software"]
---

# IMT (IM Tools)

A simple format for grey pictures by a program or library named IM Tools or Image Tools.

## How to recognise it

A text header. There is no fixed signature.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads grey pictures with 8 bits |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Pillow: formats](https://pillow.readthedocs.io/en/stable/handbook/image-file-formats.html)

## Samples

None recorded yet.

## Original software

Not found. The titles of archive.org were searched for "IM Tools" and "imtools". No site of the maker is known.

## Related formats

None recorded yet.

## Technical specification

From Pillow: lines of text with a name and a value, such as `width`, `height` and `pixel`. Lines that begin with `*` are remarks. A form feed byte (`0C`) ends the header, and the pixels follow with one byte each.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Pillow: `src/PIL/ImtImagePlugin.py`](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/ImtImagePlugin.py)
