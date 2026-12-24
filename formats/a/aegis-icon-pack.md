---
id: aegis-icon-pack
name: "Aegis icon pack"
also_known_as: []
kinds: ["icon or cursor", "document, catalogue or container"]
extensions: ["zip"]
mime_types: []
platforms: ["Android"]
developers: ["Beem Development"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Aegis icon pack

A ZIP file with pictures for the entries of Aegis, a free app for Android that makes one-time login codes.

## How to recognise it

A ZIP file with a file `pack.json` in its main folder. The JSON text has the keys `uuid`, `name`, `version` and `icons`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Aegis (Android) | imports the packs; public source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Aegis: icon packs](https://github.com/beemdevelopment/Aegis/blob/d5b5246efee1fa2c0cf2466e3df87a4f8b33a2f8/docs/iconpacks.md): the format, with an example.

## Samples

None recorded yet.

## Original software

- [Aegis on GitHub](https://github.com/beemdevelopment/Aegis)

## Related formats

- [Scalable Vector Graphics](../s/scalable-vector-graphics.md), [PNG](../p/png.md) and [JPEG](../j/jpeg.md), the formats of the pictures.

## Technical specification

**`pack.json`**

| Key | Meaning |
| --- | --- |
| `uuid` | A random ID that stays the same in all versions of the pack |
| `name` | Name of the pack |
| `version` | Number that grows with every new version |
| `icons` | List of the pictures |

**Each picture**

| Key | Meaning |
| --- | --- |
| `filename` | Its place inside the ZIP file |
| `name` | Name to show; may be missing |
| `category` | A group |
| `issuer` | List of names of services; Aegis picks the picture by them, whether in capitals or not |

The pictures are SVG, PNG or JPEG. SVG is preferred, then PNG. Other files in the ZIP file are ignored.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Aegis: icon packs](https://github.com/beemdevelopment/Aegis/blob/d5b5246efee1fa2c0cf2466e3df87a4f8b33a2f8/docs/iconpacks.md)
