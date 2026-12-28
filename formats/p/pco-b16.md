---
id: pco-b16
name: "PCO B16"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["b16"]
mime_types: ["image/vnd.pco.b16"]
platforms: []
developers: ["PCO"]
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it; our estimate without a source: about 1995"
registry_ids:
  just_solve: "PCO B16"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# PCO B16

B16 is a raster image file format used by the Camware software for PCO digital camera systems.

## How to recognise it

Files begin with ASCII characters "`PCO-`"

## Versions and variants

| Variant | What changed | Source |
|---|---|---|
| Basic header | six values | [pco.camware manual, December 2004](https://web.archive.org/web/2013/http://www.pco.de/fileadmin/user_upload/db/download/MA_CWDCOPIE_0412b.pdf) |
| Extended header | 32 values, adding display settings | same |

## What opens it

| Program | What it does |
|---|---|
| XnView | named in its format list, depth unknown |
| pco-tools | reads into an array; tested by its author with the SensiCam qe. Python; first released February 2017 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)

## Documentation

- [pco.camware manual](https://web.archive.org/web/2013/http://www.pco.de/fileadmin/user_upload/db/download/MA_CWDCOPIE_0412b.pdf), December 2004, section 8.1 (archived)
- [pco.1300 manual](https://web.archive.org/web/2015/http://www.pco.de/fileadmin/user_upload/db/download/pco_1300_V1-03_01.pdf), appendix (archived)

## Samples

None recorded yet.

## Original software

- CamWare, by PCO. Old pco.de links now lead to [Excelitas](https://www.excelitas.com/product-category/pco).

## Related formats

- [PCORAW](../p/pcoraw.md): the same company's format for recordings

## Technical specification

After the four characters `PCO-` come 32-bit integers: file size, header length, width, height and a flag that is -1 if the extended header follows. The extended header adds a black-and-white or colour flag and the lowest and highest values to show for grey, red, green and blue. A text comment may follow. The pixels are whole numbers stored in one run without compression; a 12-bit camera leaves the top four bits at zero.

## Open questions and notes

- PNGCrushCS has an entry named Pco16Bit, but its 8-byte header doesn't match the manual, so it is not listed above.
- The manual doesn't state the byte order.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PCO_B16), CC0
- <https://pypi.org/project/pco-tools/>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 317
- <http://www.pco.de/fileadmin/user_upload/db/download/MA_CWDCOPIE_0412b.pdf>
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Pco16Bit`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Pco16Bit)
- [IANA: image/vnd.pco.b16](https://www.iana.org/assignments/media-types/image/vnd.pco.b16)
