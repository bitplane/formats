---
id: lotus-1-2-3-chart
name: "Lotus 1-2-3 Chart"
also_known_as: ["Lotus PIC", "PIC"]
kinds: ["vector"]
extensions: ["pic"]
mime_types: []
platforms: ["DOS"]
developers: ["Lotus Software"]
first_released: "~1983"
date_basis: "sourced"
registry_ids:
  just_solve: "Lotus 1-2-3 Chart"
  pronom: ["x-fmt/82"]
  wikidata: []
  loc: []
  dexvert: ["lotusChart"]
opened_by: "open tool"
status: researched
needs: []
---

# Lotus 1-2-3 Chart

A chart saved by the Lotus 1-2-3 spreadsheet so that a second program, PrintGraph, could print it. It is a short list of drawing commands.

## How to recognise it

Known files begin with `01 00 00 00 01 00 08 00 44 00 00 00 00 0C 7F 09 06`. This is 17 bytes; the last one may already be the first drawing command. The Encyclopedia of Graphics File Formats prints one zero too few.

Names other tools give it: `Lotus Picture`.

## Versions and variants

No versions were found. PRONOM lists it as [x-fmt/82](https://pronom.nationalarchives.gov.uk/x-fmt/82). Later versions of 1-2-3 also used [CGM](../c/cgm.md).

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture: marked "Yes" on its own list |
| corelDRAW (run by dexvert, win7) | another old program |
| hiJaakExpress (run by dexvert, win7) | another old program |
| canvas (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [Lotus 1-2-3 .PIC File Format Details](http://sunsite.icm.edu.pl/ftp/pub/coast/msdos/lotus123/picfile.txt), by Jim Kyle (reverse-engineered; incomplete)
- [Lotus PIC File Format Summary](https://www.fileformat.info/format/lotuspic/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [Lotus File Formats for 1-2-3 Symphony & Jazz: File Structure Descriptions for Developers](https://www.amazon.com/Lotus-File-Formats-1-2-3-Symphony/dp/0201168243/)

## Samples

- [3D.PIC](https://www.webarchive.org.uk/datasets/ipres.ds.1/systems-showcase-files/collected/3D.PIC), [BAR10.PIC](https://www.webarchive.org.uk/datasets/ipres.ds.1/systems-showcase-files/collected/BAR10.PIC)
- [dexvert samples: lotusChart](https://sembiance.com/fileFormatSamples/image/lotusChart/)

## Original software

None recorded yet.

## Related formats

- [CGM](../c/cgm.md): what 1-2-3 used later

## Technical specification

After the header, numbers are 16 bits with a sign, high byte first, and 0,0 is the lower left corner. Charts are 3,200 wide and 2,311 high.

| Byte | Command | Data |
|---|---|---|
| `B0`–`BF` | choose a colour | in the low half of the byte |
| `A0` | move | x, y |
| `A2` | draw a line | x, y |
| `30` | filled shape | number of points less one, then the points |
| `D0` | filled shape with an outline | the same |
| `AC` | character size | x, y |
| `A7` | font | 0 or 1 |
| `A8` | text | one byte for position and turning, then the text and a zero |
| `60`–`6F` | end | |

In the byte of a text, the high half is the turning: 0 level, 1 upwards, 2 upside down, 3 downwards. The low half says which point of the text stands at the current place: 0 the centre, 1 the middle of the left edge, 2 of the top, 3 of the right, 4 of the bottom, 5 top left, 6 top right, 7 bottom left, 8 bottom right. The encyclopedia doesn't say how many bytes the number of points takes.

This joins two accounts that agree: Jim Kyle's notes from March 1984 and the Encyclopedia of Graphics File Formats.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Lotus_1-2-3_Chart>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Lotus_1-2-3_Chart), CC0
- [abydos' format list](http://snisurset.net/code/abydos/)
- [dexvert: `src/format/image/lotusChart.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/lotusChart.js)
- <http://sunsite.icm.edu.pl/ftp/pub/coast/msdos/lotus123/picfile.txt>
- <https://www.fileformat.info/format/lotuspic/egff.htm>
