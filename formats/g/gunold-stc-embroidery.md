---
id: gunold-stc-embroidery
name: "Gunold STC embroidery"
also_known_as: ["STC", "Gunold APS"]
kinds: ["vector"]
extensions: ["stc"]
mime_types: []
platforms: []
developers: ["Gunold"]
first_released: "<=2002"
date_basis: "sourced limit: the oldest list found that names it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation", "original software"]
---

# Gunold STC embroidery

The stitch file of APS, an embroidery design program by Gunold. It has a short header and 3 bytes for each stitch.

## How to recognise it

No mark is known. A remark in pystitch suggests that the first 40 bytes hold a text like `DESIGN:` and `STITCHES:`.

## Versions and variants

None recorded. A [Spanish table of formats](https://mibordadora.blogspot.com/2021/04/formatos-de-archivo-para-maquinas-de.html) has `.stc` twice: for Gunold, with stitches only, and as a working file of a program it calls "Aps-Ethos".

## What opens it

| Program | What it does |
|---|---|
| [pystitch](https://github.com/inkstitch/pystitch) and pyembroidery (Python) | read |
| [Wilcom EmbroideryStudio](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-7.htm) | reads, as "Gunold APS" |
| [Embird](https://www.embird.net/sw/embird/formats.htm) | lists it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [pystitch: `StcReader.py`](https://github.com/inkstitch/pystitch/blob/0593ccd8271fa565548ed38774ea9a27d598b9f3/src/pystitch/StcReader.py): the only layout found

## Samples

None found.

## Original software

- Gunold APS; no copy found

## Related formats

- [APS-Ethos ISI and STC](../a/aps-ethos-isi-embroidery.md): the same ending; perhaps the same format
- [Gunold PCH](../g/gunold-pch-embroidery.md): the design file, with outlines instead of stitches

## Technical specification

From pystitch's reader alone. embroidery-ksy describes the same and says that it was never tried on a file.

The first 40 bytes are skipped. Then come records of 3 bytes: the step across, the step up (both signed, probably in tenths of a millimetre) and a command.

| Command | Meaning |
|---|---|
| 0 | move without a stitch |
| 1 | stitch |
| 25 | end |
| any other | thread on needle *command* − 2 |

## Open questions and notes

- This may be one format with the `.stc` of [APS-Ethos](../a/aps-ethos-isi-embroidery.md): Wilcom called this one "Gunold APS" in 2002. No source settles it, and no files of the two were compared, so they have two pages.
- pystitch drops the step of a record that changes the needle.

## Sources

- Date: <http://web.archive.org/web/20060820055949/http://www.wilcom.com.au/support/truesizer/faq_detail.cfm?id=179> (Wilcom, 23 October 2002: the formats of TrueSizer 7.1, with ".STC (Gunold APS)")
- [pystitch: `StcReader.py`](https://github.com/inkstitch/pystitch/blob/0593ccd8271fa565548ed38774ea9a27d598b9f3/src/pystitch/StcReader.py)
- [embroidery-ksy: `gunold_stc`](https://github.com/broideryfab/embroidery-ksy/blob/6e7c33ec64c71575284d012bc65e203f6a67ff7e/formats/gunold_stc/README.md)
- [Wilcom EmbroideryStudio: supported machine file formats](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-7.htm)
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm)
- [Spanish table of embroidery formats](https://mibordadora.blogspot.com/2021/04/formatos-de-archivo-para-maquinas-de.html)
