---
id: stalcraft-texarr
name: "STALCRAFT texture array"
also_known_as: ["TEXARR"]
kinds: ["texture", "document, catalogue or container"]
extensions: ["texarr"]
mime_types: []
platforms: ["Windows"]
developers: ["EXBO"]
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

# STALCRAFT texture array

Several DDS textures in one file, from the online game STALCRAFT.

## How to recognise it

No signature. After a number of 4 bytes comes the name of the first texture, and after its size the letters `DDS `.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| - [sc-file](https://github.com/onejeuu/sc-file) | takes the textures out |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- sc-file, [decoder.py](https://github.com/onejeuu/sc-file/blob/e7695acfd60e5fcbb9bfc6b576b047be30b7f036/scfile/formats/texarr/decoder.py) and [TEXARR.bt](https://github.com/onejeuu/sc-file/blob/e7695acfd60e5fcbb9bfc6b576b047be30b7f036/templates/TEXARR.bt): code of the reader and a template

## Samples

None recorded yet.

## Original software

- STALCRAFT

## Related formats

- [STALCRAFT MIC picture](../s/stalcraft-mic.md) and [STALCRAFT texture (OL)](../s/stalcraft-ol.md), other pictures of the game

## Technical specification

Numbers have the high byte first.

| Size | Meaning |
| --- | --- |
| 4 | number of textures |

Then for each texture:

| Size | Meaning |
| --- | --- |
| 2 | length of the name |
| | name. A `:` in it stands for a folder: the reader turns it to `/` and adds `.dds` |
| 4 | size of the texture in bytes |
| | the texture, a complete DDS file |

## Open questions and notes

- Reader and template come from one project.

## Sources

- Date: no source
- [decoder.py](https://github.com/onejeuu/sc-file/blob/e7695acfd60e5fcbb9bfc6b576b047be30b7f036/scfile/formats/texarr/decoder.py)
- [TEXARR.bt](https://github.com/onejeuu/sc-file/blob/e7695acfd60e5fcbb9bfc6b576b047be30b7f036/templates/TEXARR.bt)
