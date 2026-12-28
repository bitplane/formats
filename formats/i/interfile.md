---
id: interfile
name: "Interfile"
also_known_as: ["Interfile V3.3", "Intermediate file format"]
kinds: ["scientific or geospatial"]
extensions: ["hdr", "img", "h33", "i33", "hv", "v", "hs", "s"]
mime_types: []
platforms: []
developers: ["COST-B2 project"]
first_released: "<=1989"
date_basis: "an article on the exchange protocol, cited in the specification; version 3.3 is dated 1 January 1992"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Interfile

Interfile carries nuclear medicine pictures from one maker's computer to another. A text file describes the picture in lines such as `matrix size [1] := 64`; the pixels are usually in a second file. European research groups made it in the COST-B2 project.

## How to recognise it

- The first line is `!INTERFILE :=`. Upper and lower case don't matter.
- Every line is a name, then `:=`, then a value.

## Versions and variants

| Variant | What differs |
| --- | --- |
| Version 3.2 | The earlier form. Its headers can be turned into version 3.3 |
| Version 3.3 | The one described here |
| STIR's form | Header `.hs` or `.hv`, data `.s` or `.v`; extra names for PET scanners and for pictures in three dimensions |
| Siemens PET scanners | Extra names that start with `%`, for example `%sms-mi version number` |

## What opens it

| Program | What it does |
|---|---|
| [XMedCon](https://xmedcon.sourceforge.io/) | Reads and writes version 3.3, as `.h33` and `.i33` |
| [STIR](https://stir.sourceforge.net/) | Reads and writes its own form |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [A Specification of Interfile Version 3.3](https://web.archive.org/web/2005id_/http://www.keston.com/Interfile/interfile33.complete), by A. Todd-Pokropek, T. D. Cradduck and F. Deconinck. Archive copy; the [official site](https://web.archive.org/web/20051023182732/http://www.keston.com:80/Interfile/) is gone
- [InterFile](https://xmedcon.sourceforge.io/Docs/InterFile), XMedCon's notes and list of names
- [interfile.cxx](https://github.com/UCL/STIR/blob/6c98811b7204b55cacce55d8661a1732e851051e/src/IO/interfile.cxx) and [InterfileHeader.cxx](https://github.com/UCL/STIR/blob/6c98811b7204b55cacce55d8661a1732e851051e/src/IO/InterfileHeader.cxx), STIR's reader
- [Medical Image Format FAQ, part 2](http://www.dclunie.com/medical-image-faq/html/part2.html), a short description, also of Qsh

## Samples

The official site had test pictures for programmers in a folder named Phantoms; its [list](https://web.archive.org/web/20051023183637/http://www.keston.com:80/Phantoms/) is archived. Whether the pictures were archived too wasn't checked.

## Original software

None recorded yet.

## Related formats

- [ACR-NEMA 1.0 / 2.0](../a/acr-nema-1-0-2-0.md), [DICOM](../d/dicom.md): the standards for scanners in general
- [NRRD](../n/nrrd.md): another pair of text header and plain pixels
- Qsh, a set of programs by Gerald Maguire and Marilyn Noz of the 1980s, also kept pictures as a text header (`.qhd`) and a data file (`.qim`). It builds on the same report and influenced Interfile. Its layout wasn't found.

## Technical specification

The header is text. A line holds `name := value`, and all after a semicolon is a comment. In names and in values chosen from a list, upper and lower case, spaces, tabs, underscores and exclamation marks don't count. The exclamation mark only shows which names are required. A line ends with CR, LF or both. Names, values and comments have at most 255 characters. The last line is `!END OF INTERFILE :=`.

| Name | Value |
| --- | --- |
| name of data file | The file with the pixels. If header and pixels share a file, its own name; the header then ends with Ctrl-Z (byte 0x1A) |
| data offset in bytes | Start of the pixels in that file, 0 if missing |
| data starting block | The older form of the same, in blocks of 2048 bytes |
| imagedata byte order | BIGENDIAN (used if missing) or LITTLEENDIAN |
| type of data | Static, Dynamic, Gated, Tomographic, Curve, ROI or Other. Decides which other names follow |
| total number of images | Number of pictures in the data file |
| number of energy windows | 1 if missing |
| matrix size [1], matrix size [2] | Columns, rows |
| number format | unsigned integer, signed integer, long float, short float, bit or ASCII |
| number of bytes per pixel | 1, 2, 4 and so on; no meaning for bit |
| scaling factor (mm/pixel) [1], [2] | Pixel size across and down |
| data compression, data encode | Name of a method, or none. The methods aren't described |

- The first pixel is at the top left, and rows run from top to bottom.
- In bit pictures, the highest bit of a byte is the leftmost pixel.
- ASCII pixels are written as numbers, in lines of at most 255 characters.
- Pictures follow each other in the order of the loops in the header: first all pictures of the first energy window, then those of the second. Within a window, a dynamic study is ordered by frame group, a gated one by time window, a tomographic one by detector head.
- The lines may stand in any order within their group (a loop or an "if"), but not outside it.

## Open questions and notes

- The specification suggests `.HDR` for the header and `.IMG` for the pictures, but doesn't demand it. [Analyze](../a/analyze-avw.md) uses the same two endings.
- The base was Report No. 10 of the American Association of Physicists in Medicine, of 1982.
- A version 4 was planned with folders of studies. Whether it appeared isn't known.

## Sources

- [A Specification of Interfile Version 3.3](https://web.archive.org/web/2005id_/http://www.keston.com/Interfile/interfile33.complete)
- [official site](https://web.archive.org/web/20051023182732/http://www.keston.com:80/Interfile/)
- [InterFile](https://xmedcon.sourceforge.io/Docs/InterFile)
- [interfile.cxx](https://github.com/UCL/STIR/blob/6c98811b7204b55cacce55d8661a1732e851051e/src/IO/interfile.cxx)
- [InterfileHeader.cxx](https://github.com/UCL/STIR/blob/6c98811b7204b55cacce55d8661a1732e851051e/src/IO/InterfileHeader.cxx)
- [Medical Image Format FAQ, part 2](http://www.dclunie.com/medical-image-faq/html/part2.html)
