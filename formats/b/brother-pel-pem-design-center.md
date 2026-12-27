---
id: brother-pel-pem-design-center
name: "Brother PEL and PEM Design Center files"
also_known_as: ["PEL", "PEM"]
kinds: ["raster", "vector"]
extensions: ["pel", "pem"]
mime_types: []
platforms: ["Windows"]
developers: ["Brother"]
first_released: "<=2004"
date_basis: "sourced limit: the date of the oldest description"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "samples", "reverse engineering"]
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

- PE-DESIGN gives `.pem` its own version numbers. Designs with the hoop sizes of 200 x 360 and 297 x 465 mm are saved as "PEM v. 11.4"

## What opens it

| Program | What it does |
|---|---|
| [Brother PE-Design](https://download.brother.com/welcome/doch100145/pedesign10im01en.pdf) | reads and writes. Version 11 still has Design Center and `.pem`, by [Brother's list of changes](https://support.brother.com/g/s/hf/ped_info/ped11/one_click_update/en/ped11update_info.html). A `.pem` can be saved for an older version, with some loss, and put into Layout & Editing to be sewn |

[libembroidery](https://github.com/Embroidermodder/libembroidery) lists both endings, but its readers are empty.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Brother: PE-Design 10 manual](https://download.brother.com/welcome/doch100145/pedesign10im01en.pdf), the chapter on Design Center

Two searches found no layout and no open reader.
- [Brother: PE-Design 6 manual](https://archive.org/details/manuallib-id-2484453), 2004, a scan: stage 2 saves `.pel`, stages 3 and 4 save `.pem`
- [Brother: PE-DESIGN 11, reference guide](https://download.brother.com/welcome/doch101405/ped11_rg01en.pdf): the systems and the key

## Samples

None recorded yet.

## Original software

- Brother PE-Design. The [trial of version 11](https://www.brother.com/common/hsm/ped11/ped11trial.html) comes without Design Center
- [PE-DESIGN 1.0](https://archive.org/details/brother-pe-design-ver-1.0-disk-1), two disks
- [PE-DESIGN 2.0](https://archive.org/details/pe-desig20nl), in Dutch, dated 1999 there
- [PE-DESIGN 4, upgrade](https://archive.org/details/pe-design-ver4-upgrade), dated 2000 there
- [PE-DESIGN 10.21](https://archive.org/details/pe-design-10.21)
- [PE-DESIGN 11](https://archive.org/details/pe-design-11)

None of them was opened for this page. PE-DESIGN 11 runs on Windows 7, 8.1 and 10 and doesn't start without its "Software Key", a USB device.

## Related formats

- [Brother PES](../b/brother-embrid-pes.md): the finished design
- [Brother PMV](../b/brother-pmv-stitch.md): stitch patterns. PE-Design's own endings for patterns are `.pas` for stamps and fillings and `.pmf` for motifs

## Technical specification

No description of the layout was found.

## Open questions and notes

- `.pel` keeps a plain line picture, so it may be the easier of the two.
- `.pem` is also the ending of keys and certificates, which aren't pictures.

## Sources

- Date: the manual of PE-DESIGN 6 is dated July 2004 and has both endings. It says that users of versions 1.0 to 5.0 can move up to it, but not whether they had them
- [Brother: PE-Design 10 manual](https://download.brother.com/welcome/doch100145/pedesign10im01en.pdf)
- [libembroidery: `format-pel.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-pel.c) and [`format-pem.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-pem.c)
- [Brother: PE-Design 6 manual](https://archive.org/details/manuallib-id-2484453)
- [Brother: PE-DESIGN 11, list of changes](https://support.brother.com/g/s/hf/ped_info/ped11/one_click_update/en/ped11update_info.html)
- [Brother: PE-DESIGN 11, reference guide](https://download.brother.com/welcome/doch101405/ped11_rg01en.pdf)
