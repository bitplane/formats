---
id: harlequin-page-buffer
name: "Harlequin page buffer"
also_known_as: ["PGB"]
kinds: ["raster"]
extensions: ["pgb"]
mime_types: ["image/vnd.globalgraphics.pgb"]
platforms: ["Windows", "Classic Mac OS"]
developers: ["Harlequin", "Global Graphics"]
first_released: "<=2002"
date_basis: "sourced limit: the date of the oldest description"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "samples", "original software"]
---

# Harlequin page buffer

Finished pages from the Harlequin RIP, the program by Global Graphics that turns page descriptions into pixels for a printing press. The files are for storing pages and passing them on inside a print shop. The RIP was first made by Harlequin, a British firm that Global Graphics took over in 1999. Other firms sold it with their machines, for example ECRM.

## How to recognise it

Begins with `2F 50 47 42 20` (`/PGB` and a space). Global Graphics' own example goes on with `<<`. The readable part ends with a line that begins with `%%PGBEndHeader`. The extension is `.pgb`.

## Versions and variants

The manual of 2002 says that the RIP from version 5.0 on also takes the files of version 4.5, and files made on another kind of computer. The example in Global Graphics' documentation has header version 20.

## What opens it

| Program | What it does |
|---|---|
| Harlequin RIP, and tools with its reading library under licence | use the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [IANA: image/vnd.globalgraphics.pgb](https://www.iana.org/assignments/media-types/image/vnd.globalgraphics.pgb)
- Global Graphics: [the headers of page buffer files](https://documentation.globalgraphics.com/hqnc/pagebuffer-file-headers) and [page buffer files](https://documentation.globalgraphics.com/hqnc/pagebuffer-files): what they are for, with a whole header as an example
- [ECRM RIP manual for Windows NT](https://archive.org/details/manualzilla-id-5890221), 2002: chapters on saving pages and on printing page buffer files. There is one [for Classic Mac OS](https://archive.org/details/manualzilla-id-5852246) too, May 2004
- [Navigator RIP manual, version 8.1](https://archive.org/details/manualzilla-id-5942433), 2009: a later version of the same RIP. It also puts single-page PGB files together into one flat, and has a chapter on printing page buffer files

## Samples

None found yet.

## Original software

The Harlequin RIP, first sold as ScriptWorks, and the versions of it by other firms. It is still sold. No copy of an old version was found.

## Related formats

None known.

## Technical specification

Global Graphics' public documentation shows the beginning of the file. The full specification is given only to partners who sign a secrecy agreement.

| Part | What it is |
|---|---|
| Header | readable text in the style of PostScript: `/PGB <<`, then names with values, then `>>` |
| Filling | spaces |
| End of the header | the line `%%PGBEndHeader: *** DO NOT ALTER THIS COMMENT (OR ANYTHING BEYOND IT) ***` |
| Mark | `pgbimage` |
| Tables | the size of each band, then the place of each band |
| Bands | the pixels, packed in a way that Global Graphics keeps secret |

A page is cut into bands, which are groups of rows. The main names in the header are:

| Name | What it says |
|---|---|
| `/PageHeaderVersion` | version of the header; 20 in the example |
| `/HighByteFirst` | order of the bytes |
| `/ImageWidth`, `/ImageHeight` | size of the page in pixels |
| `/XResolution`, `/YResolution` | pixels per inch |
| `/BandHeight`, `/BytesInLine`, `/BytesInBand`, `/MaxBand` | how the bands are laid out |
| `/Compressed`, `/RunLength` | whether and how the bands are packed |
| `/ColorType`, `/ColorBits`, `/RasterDepth`, `/InterleavingStyle` | kind of colours, bits, and how the inks are mixed in the file |
| `/NumChannels`, `/Colorants` | the inks, each with its name and near colours in RGB and CMYK |
| `/JobName`, `/DeviceName` | name of the job and of the output device |

Some of the names depend on the output device.

## Open questions and notes

None recorded yet.

## Sources

- <https://www.iana.org/assignments/media-types/image/vnd.globalgraphics.pgb>
- Date, as a limit: the copyright line (1992 to 2002) of the [ECRM RIP manual for Windows NT](https://archive.org/details/manualzilla-id-5890221)
- The makers: <https://en.wikipedia.org/wiki/Harlequin_(software_company)>, <https://en.wikipedia.org/wiki/Global_Graphics>
