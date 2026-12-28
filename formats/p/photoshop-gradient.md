---
id: photoshop-gradient
name: "Photoshop Gradient"
also_known_as: ["GRD"]
kinds: ["raster", "vector"]
extensions: ["grd", "jgd", "PspGradient"]
mime_types: []
platforms: ["Windows", "Classic Mac OS", "macOS"]
developers: ["Adobe"]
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
needs: ["samples", "date", "documentation", "specification"]
---

# Photoshop Gradient

A set of colour blends for Photoshop. Each blend has a name, a list of colours at certain places and a second list for how see-through it is.

## How to recognise it

The first four bytes are `8BGR`. Two bytes with the version follow, 3 or 5, high byte first.

## Versions and variants

| Version | Content |
|---|---|
| 3 | fixed fields |
| 5 | a tree of named fields, the general form that Photoshop also uses in other files |

SwatchBooker also lists the endings `jgd` and `PspGradient` for this form.

## What opens it

| Program | What it does |
|---|---|
| [SwatchBooker](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/adobe_grd.py) (Python) | reads versions 3 and 5 |
| [psd-grd](https://github.com/hi104/psd-grd/blob/9f2fb3f69d270b3b215733136a95395fc2d3993d/typescript/grd-parser.ts) (TypeScript) | reads version 5 |
| [grd_to_cmap](https://github.com/abought/grd_to_cmap/blob/9ea8f685c4f847749232b6db9fed422dc32780a3/grd_reader.py) (Python) | reads version 5 and makes colour maps for matplotlib and JavaScript |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [adobe_grd.py](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/adobe_grd.py) of SwatchBooker
- [grd_reader.py](https://github.com/abought/grd_to_cmap/blob/9ea8f685c4f847749232b6db9fed422dc32780a3/grd_reader.py) of grd_to_cmap, built on work of the re-lab team

## Samples

None recorded yet.

## Original software

Adobe Photoshop.

## Related formats

- [Photoshop Color Swatches](../p/photoshop-color-swatches.md), with the same kinds of colour
- [Photoshop pattern (PAT)](../p/photoshop-pattern.md), [Photoshop brush](../p/photoshop-brush.md) and [Photoshop custom shapes (CSH)](../p/photoshop-custom-shape-csh.md), other sets for the same program
- [GIMP gradient](../g/gimp-gradient.md), the blends of GIMP

## Technical specification

All numbers have the high byte first.

### Version 3

After the version come 2 bytes with the number of blends. Each blend:

| Size | Meaning |
|---|---|
| 1 | length of the name |
| | the name |
| 2 | number of colour stops |
| 20 for each | the colour stops |
| 2 | number of opacity stops |
| 10 for each | the opacity stops |
| 6 | not known |

A colour stop:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | place, from 0 to 4096 |
| 4 | 4 | middle between this stop and the next, in percent; 50 as a rule |
| 8 | 2 | kind of colour, as in [Photoshop Color Swatches](../p/photoshop-color-swatches.md) |
| 10 | 8 | four values |
| 18 | 2 | 0 for this colour, 1 for the foreground colour of the program, 2 for the background colour |

An opacity stop has the same first two fields and then 2 bytes with the opacity from 0 to 255.

### Version 5

After the version come 4 bytes, and then a tree of objects.

| Part | How it is stored |
|---|---|
| object | name as text; a key for its class; 4 bytes with the number of fields; then for each field a key, 4 letters for the type and the value |
| key | 4 bytes with the length and then the letters; a length of 0 means 4 letters |
| text | 4 bytes with the number of characters, then UTF-16 |

| Type | Value |
|---|---|
| `Objc` | an object |
| `VlLs` | 4 bytes with the number of entries, each with its type and value |
| `TEXT` | text |
| `long` | whole number of 4 bytes |
| `doub` | real number of 8 bytes |
| `UntF` | 4 letters for the unit and a real number of 8 bytes |
| `bool` | 1 byte |
| `enum` | two keys: the kind of choice and the choice |
| `tdta` | 4 bytes with a length, then bytes |

The outer object has a list `GrdL`. Each entry holds an object `Grad` with these fields.

| Key | Meaning |
|---|---|
| `Nm  ` | name |
| `GrdF` | `CstS` for a blend with stops |
| `Intr` | smoothness, 4096 for the full amount |
| `Clrs` | list of colour stops |
| `Trns` | list of opacity stops |

A colour stop has `Lctn`, the place from 0 to 4096, `Mdpn`, the middle in percent, and `Type`: `UsrS` for a colour of its own in `Clr `, `FrgC` for the foreground and `BckC` for the background colour. An opacity stop has `Lctn`, `Mdpn` and `Opct` in percent.

| Class of `Clr ` | Fields |
|---|---|
| `RGBC` | `Rd  `, `Grn `, `Bl  ` from 0 to 255 |
| `HSBC` | `H   ` in degrees, `Strt` and `Brgh` in percent |
| `CMYC` | `Cyn `, `Mgnt`, `Ylw `, `Blck` in percent |
| `Grsc` | `Gry ` in percent |
| `LbCl` | `Lmnc`, `A   `, `B   ` |
| `BkCl` | a colour of a colour book, with its name in `Nm  ` |

## Open questions and notes

- `GrdF` can also name blends made of noise. None of the three readers takes them apart.
- psd-grd and grd_to_cmap skip the start of the tree by a fixed length, 32 and 28 bytes, and don't look at the version.
- psd-grd knows the type for raw bytes as `tdtd`, the other two as `tdta`.
- Still to find: noise gradients

## Sources

- Date: no source
- [adobe_grd.py](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/adobe_grd.py)
- [grd_reader.py](https://github.com/abought/grd_to_cmap/blob/9ea8f685c4f847749232b6db9fed422dc32780a3/grd_reader.py)
