---
id: lotus-1-2-3-chart
name: "Lotus 1-2-3 Chart"
also_known_as: []
kinds: ["vector"]
extensions: ["pic"]
mime_types: []
platforms: []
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
status: draft
needs: ["versions", "specification"]
---

# Lotus 1-2-3 Chart

Lotus 1-2-3 Chart, or Lotus PIC, is a vector graphics format associated with [Lotus 1-2-3](https://fileformats.archiveteam.org/wiki/Lotus_1-2-3) and associated program PrintGraph. Based on Lotus Picture Description Language.

## How to recognise it

Known Lotus PIC files begin with 16 bytes `01 00 00 00 01 00 08 00 44 00 00 00 00 0c 7f 09 06`. The significance of these byte values is not known. The last four bytes may equal the width and height minus one.

[Ed. note: The Encyclopedia of Graphics File Formats appears to have an error: It says there are three 0x00 bytes after the 0x44 byte, when there probably should be four.]

All PIC files start with the 16 byte header and end with opcode 6nh, this terminates the interpretation of the PDL instructions. The variable n represents the lower order four bits of the opcode byte, and can be any value.

PIC files can be device specific on how they are interpreted.

Names other tools give it: `Lotus Picture`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Lotus 1-2-3 Chart | not given | [x-fmt/82](https://pronom.nationalarchives.gov.uk/x-fmt/82) |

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

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Lotus_1-2-3_Chart>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Lotus_1-2-3_Chart), CC0
- [abydos' format list](http://snisurset.net/code/abydos/)
- [dexvert: `src/format/image/lotusChart.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/lotusChart.js)
