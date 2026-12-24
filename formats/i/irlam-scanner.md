---
id: irlam-scanner
name: "Irlam scanner picture"
also_known_as: ["Irlam 24-bit picture"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["RISC OS"]
developers: ["Irlam Instruments"]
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
needs: ["date", "samples", "original software", "specification"]
---

# Irlam scanner picture

Colour pictures with 24 bits per pixel from the scanners that Irlam Instruments sold for Acorn computers.

## How to recognise it

The file starts with `Irlam`. The maker's [YUV pictures](../i/irlam-yuv411.md) start with `IRLAM` in capitals. The RISC OS file type is &69B.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| ChangeFSI (Acorn) | reads it; one line of its document says that it "can be written" |
| Translator (John Kortink) | reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats): the mark and the number of bits
- [Unofficial Acorn file type list](https://mdfs.net/Docs/Comp/Acorn/Filetypes): the file type

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Irlam YUV 411 picture](../i/irlam-yuv411.md): another picture format of the maker

## Technical specification

After the mark come pixels with 24 bits each, 8 bits per colour. The other fields of the header, the order of the colours and the row order were not found. ChangeFSI's document warns that the brightness may need correcting.

## Open questions and notes

- The list of output formats in the same document doesn't have this format.

## Sources

- Date: no source
- [Translator](https://web.archive.org/web/2005/http://web.inter.nl.net/users/J.Kortink/home/software/translator/index.htm): its list of formats
- [Chris's Acorns: Irlam ColourMobile](https://chrisacorns.computinghistory.org.uk/32bit_UpgradesH2Z/Irlam_ColourMobile.html): one of the maker's scanners, delivered with ChangeFSI
- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats)
- [Unofficial Acorn file type list](https://mdfs.net/Docs/Comp/Acorn/Filetypes)
