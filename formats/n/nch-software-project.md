---
id: nch-software-project
name: "NCH Software project (LSDF)"
also_known_as: ["LSDF"]
kinds: ["document, catalogue or container", "raster", "vector"]
extensions: ["ppp", "drp", "ccd", "ddp", "3dp", "wpp", "cdo", "voxal", "mpdp", "deproj", "ecf"]
mime_types: []
platforms: ["Windows", "Macintosh"]
developers: ["NCH Software"]
first_released: "<=2020"
date_basis: "sourced limit: the date of an installer of PhotoPad 6.59, November 2020"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification", "samples"]
---

# NCH Software project (LSDF)

The project files of many programs by the Australian company NCH Software share one layout. Among the programs are the photo editor PhotoPad, the drawing program DrawPad, the chart program ClickCharts, the house planner DreamPlan and the 3D converter Spin3D. Sound and music programs of the company use it too. Each program has its own filename ending.

## How to recognise it

The first four letters are `lsdf` (`6C 73 64 66`), followed by `01 00`. The same four letters are also the last four bytes of the file.

## Versions and variants

The number at offset 6 goes with the program. These were found by Tyler Thorsted:

| Program | Ending | Number at offset 6 |
|---|---|---|
| PhotoPad | `.ppp` | 2 |
| MixPad | `.mpdp` | 4 |
| Crescendo | `.cdo` | 5 |
| Disketch | `.deproj` | 7 |
| ClickCharts | `.ccd` | 10 |
| Voxal | `.voxal` | 12 |
| DreamPlan | `.ddp` | 19 |
| DrawPad | `.drp` | 21 |
| WavePad | `.wpp` | 26 |
| Spin3D | `.3dp` | 32 |

A settings file of the program Zulu, with the ending `.ecf`, has the number 12 like Voxal. So the number may not always name the program.

## What opens it

| Program | What it does |
|---|---|
| PhotoPad, DrawPad, ClickCharts, DreamPlan, Spin3D | each opens its own kind of file |

No open reader was found in a search for repositories.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NCH Software](https://preservation.tylerthorsted.com/2024/12/06/nch-software/), an article by Tyler Thorsted with the start of six files and one whole small file in hexadecimal

## Samples

None recorded yet.

## Original software

The programs are sold by NCH Software for Windows and Mac.

- [PhotoPad](https://www.nchsoftware.com/photoeditor/index.html)
- [DrawPad](https://www.nchsoftware.com/drawpad/index.html)
- [NCH Suite Setup Applications](https://archive.org/details/nch-suite-setup-applications) for Windows: installers of 15 programs of the company, most of them of 2020, among them PhotoPad 6.59, WavePad 11.29 and Disketch 6.21

None of them was opened for this page.

## Related formats

None known.

## Technical specification

This layout was worked out for this page from the bytes printed in the article. The article itself describes only the first eight bytes and the last four. All numbers are low byte first.

### Header

| Offset | Bytes | Meaning |
|---|---|---|
| 0 | 4 | `lsdf` |
| 4 | 2 | 1 |
| 6 | 2 | number that goes with the program |
| 8 | 2 | 0 in the printed files |
| 10 | 2 | differs, 0 to 7; meaning unknown, perhaps a version |
| 12 | 4 | 0 in the printed files |
| 16 | 8 | length of the records that follow |
| 24 | | records |
| end | 4 | `lsdf` |

In the one file that is printed whole, the length is 107 and the file is 135 bytes long. That is 24 bytes of header, the records and the 4 letters at the end.

### Records
Each record has a head of 12 bytes and then its data.

| Offset | Bytes | Meaning |
|---|---|---|
| 0 | 2 | number of the record; its meaning depends on the program |
| 2 | 2 | kind of data |
| 4 | 8 | length of the data |

These kinds appear in the printed bytes:

| Kind | Data |
|---|---|
| 0 | further records, one after the other |
| 1 | one byte, 0 or 1 in the printed files |
| 2 | 4 bytes, a whole number |
| 3 | 8 bytes, all 0 in the printed files |
| 4 | 4 bytes, a floating-point number |
| 6 | text with a zero byte at the end |
| 7 | a block of bytes, such as a picture or the points of a 3D model |

### Pictures in PhotoPad
The printed start of a PhotoPad file has a record of kind 6 with the text `original_image`. Soon after it comes a record of kind 7 that holds a whole [PNG](../p/png.md) file.

## Open questions and notes

- The meanings of the kinds are read off a few examples and have not been tested on other files.
- The numbers of the records are not explained anywhere that was found.
- Other endings of the company, such as the older sound format `.dct`, don't use this layout.
- Still to find: meaning of the record numbers

## Sources

- Date: [NCH Suite Setup Applications](https://archive.org/details/nch-suite-setup-applications)
- [NCH Software, article by Tyler Thorsted](https://preservation.tylerthorsted.com/2024/12/06/nch-software/)
- [PhotoPad, product page](https://www.nchsoftware.com/photoeditor/index.html)
- [DrawPad, product page](https://www.nchsoftware.com/drawpad/index.html)
