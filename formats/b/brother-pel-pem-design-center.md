---
id: brother-pel-pem-design-center
name: "Brother PEL and PEM Design Center files"
also_known_as: ["PEL", "PEM"]
kinds: ["raster", "vector"]
extensions: ["pel", "pem"]
mime_types: []
platforms: ["Windows"]
developers: ["Brother"]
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
needs: ["date", "specification", "samples", "original software", "reverse engineering"]
---

# Brother PEL and PEM Design Center files

Files of Design Center, the part of Brother's PE-Design that turns a picture into embroidery in four steps. They keep the work between the steps, and machines can't read them. Some lists call them stitch files; Brother's manual shows that they aren't.

| Step | Saved as |
|---|---|
| 1, original image | `.bmp` |
| 2, line image: the outlines, as a picture | `.pel` |
| 3, figure handles: outlines as lines with points | `.pem` |
| 4, sew settings: threads and stitches for lines and areas | `.pem` |

## How to recognise it

Only the ending is known.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Brother PE-Design](https://download.brother.com/welcome/doch100145/pedesign10im01en.pdf) up to 10 | reads and writes. A `.pem` can be saved for an older version, with some loss, and put into Layout & Editing to be sewn |

[libembroidery](https://github.com/Embroidermodder/libembroidery) lists both endings, but its readers are empty.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Brother: PE-Design 10 manual](https://download.brother.com/welcome/doch100145/pedesign10im01en.pdf), the chapter on Design Center

Two searches found no layout and no open reader.

## Samples

None recorded yet.

## Original software

- Brother PE-Design. The [trial of version 11](https://www.brother.com/common/hsm/ped11/ped11trial.html) comes without Design Center

## Related formats

- [Brother PES](../b/brother-embrid-pes.md): the finished design
- [Brother PMV](../b/brother-pmv-stitch.md): stitch patterns. PE-Design's own endings for patterns are `.pas` for stamps and fillings and `.pmf` for motifs

## Technical specification

No description of the layout was found.

## Open questions and notes

- `.pel` keeps a plain line picture, so it may be the easier of the two.
- `.pem` is also the ending of keys and certificates, which aren't pictures.

## Sources

- Date: not found
- [Brother: PE-Design 10 manual](https://download.brother.com/welcome/doch100145/pedesign10im01en.pdf)
- [libembroidery: `format-pel.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-pel.c) and [`format-pem.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-pem.c)
