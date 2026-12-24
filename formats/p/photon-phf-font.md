---
id: photon-phf-font
name: "QNX Photon bitmap font (PHF)"
also_known_as: ["Photon Font File"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["phf"]
mime_types: []
platforms: ["QNX"]
developers: ["QNX"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples"]
---

# QNX Photon bitmap font (PHF)

Dot fonts of Photon, the graphic desktop of the operating system QNX. The tool `bdf_2_phf` makes them from BDF fonts. A file can have 64 KB at most, so a large set of characters needs several.

## How to recognise it

`FQ`, then mostly `00`

## Versions and variants

| Version | |
|---|---|
| 1 | Photon on QNX 4. The one described below |
| 2 | Photon on QNX 6. Its layout was not found |

## What opens it

| Program | What it does |
|---|---|
| Photon (QNX) | shows them |
| `bdf_2_phf`, later `bdftophf2` (QNX) | makes them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [An Overview of the Photon Font (PHFv1) File](https://forums.openqnx.com/t/topic/30011), posted by a member of a QNX news group in 2002, with the source of a small editor
- [QNX: bdf_2_phf](https://www.qnx.com/developers/docs/qnx_4.25_docs/photon114/run_inst/utils/bdf_2_phf.html), manual page
- [QNX: Understanding Encodings, Fonts, Languages and Code Tables](https://www.qnx.com/developers/docs/6.4.1/photon/prog_guide/understanding_fonts.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From the paper of 2002. Numbers have 2 bytes, the low one first. The paper does not say so, but QNX 4 ran on Intel processors only, and the mark fits.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `FQ` |
| 2 | 2 | flags: 100 hex has a list of places, 200 hex a width for each character, 400 hex measures for each character |
| 4 | 4 | width and height |
| 8 | 4 | width and height of the box around all characters |
| 12 | 2 | not used |
| 14 | 2 | place of the list of places |
| 16 | 2 | bytes for each character |
| 18 | 2 | place of the widths or measures |
| 20 | 8 | not used |
| 28 | 2 | position of the underline |
| 30 | 2 | position of the baseline |
| 32 | 2 | first character in Unicode |
| 34 | 2 | number of characters |
| 36 | | text with a description |

**List of places:** for each character 2 bytes with the place of its picture in the file.

**Measures**, 8 bytes for each character: width and height of the picture, 2 bytes each, baseline and left offset, signed, 1 byte each, and how far to move on, 2 bytes.

**Pictures.** Rows from the top, each filled up to whole bytes. The highest bit is the left pixel.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [An Overview of the Photon Font (PHFv1) File](https://forums.openqnx.com/t/topic/30011)
- [QNX: bdf_2_phf](https://www.qnx.com/developers/docs/qnx_4.25_docs/photon114/run_inst/utils/bdf_2_phf.html)
- [QNX: Understanding Encodings, Fonts, Languages and Code Tables](https://www.qnx.com/developers/docs/6.4.1/photon/prog_guide/understanding_fonts.html)
