---
id: iris-cmyk-front-end-processor-ct
name: "IRIS CMYK Front End Processor CT"
also_known_as: []
kinds: ["raster"]
extensions: ["ct"]
mime_types: []
platforms: ["DOS"]
developers: ["IRIS Graphics"]
first_released: "<=1990"
date_basis: "sourced limit: the date of the manual"
registry_ids:
  just_solve: "IRIS CMYK Front End Processor CT"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "original software"]
---

# IRIS CMYK Front End Processor CT

The pictures of the IRIS Front End Processor (FEP), a computer with DOS that prepared pictures for the colour ink-jet printers of IRIS Graphics, Inc. of Bedford, Massachusetts. They are [TGA](../t/tga.md) files with a picture type of their own for CMYK. The FEP turned every picture that it loaded into this format.

The manual of the FEP calls it "IRIS Image File Format". The name used here comes from the list of [XnView](https://fileformats.archiveteam.org/wiki/XnView). That both are the same is very probable, but no source says so.

## How to recognise it

Extension `.ct`, which [Scitex CT](../s/scitex-ct.md) uses too. Files made as the manual says have `F8` as first byte and `82` as third byte (see below).

## Versions and variants

None are known. The printers with the FEP also took other formats, among them [Scitex CT](../s/scitex-ct.md) from tape, DDES, Truevision, Wavefront and Alias. These are not kinds of this one.

## What opens it

No open reader was found.

| Program | What it does |
|---|---|
| Image Alchemy | writes "Iris CT", says its manual (closed) |
| XnView | named in its format list, depth unknown |

## Documentation

- [Reference manual: IRIS Series 3000 Front End Processor](https://archive.org/details/bitsavers_irisGraphiManualIRISSeries3000FrontEndProcessorFeb_12601628), revision 2.1, 13 February 1990. Appendix C, pages 75 and 76, gives the layout
- [Image Alchemy user's manual, version 1.11](https://archive.org/details/manualzilla-id-5894277), Handmade Software, 1998, page 175: "32 bit CMYK", used by Iris printers

### More links

- [Reference manual (PDF)](http://bitsavers.informatik.uni-stuttgart.de/pdf/irisGraphics/01703-201_Reference_Manual_IRIS_Series_3000_Front_End_Processor_Feb_1990.pdf)
- [Full text of "irisGraphics :: 01703-201 Reference Manual IRIS Series 3000 Front End Processor Feb 1990"](https://archive.org/stream/bitsavers_irisGraphiManualIRISSeries3000FrontEndProcessorFeb_12601628/01703-201_Reference_Manual_IRIS_Series_3000_Front_End_Processor_Feb_1990_djvu.txt)
- [Iris/CT, a plug-in for Photoshop by Total Integration](http://www.pluginsworld.com/plugins_80/adobe/photoshop/total_integration/iris_ct.html): the address now leads to an unrelated site

## Samples

None recorded yet.

## Original software

- The software of the FEP, for DOS; IRIS Graphics, by 1990. No copy was found
- Iris/CT, a plug-in for Photoshop on the Macintosh that read and wrote "Iris CMYK FEP image files". It cost $495 in September 1992 ([MacUser, September 1992](https://archive.org/details/MacUser9209September1992)) and is described in the [Macintosh Product Registry of 1994](https://archive.org/details/macintosh-product-registry-v-7-n-4). The program itself was not found. The maker's [updater from 4.0.0 to 4.0.1](https://web.archive.org/web/20060328200721/http://www.totalint.com/support/downloads/IRISCT4.0.0to4.0.1.sit.hqx) (42 KB) is in the web archive; it only changes an installed copy

## Related formats

- [Scitex CT](../s/scitex-ct.md): another print format with the same extension

## Technical specification

From the manual of 1990. The format is an extension of Truevision's format, with the picture type 130.

| Bytes | Contents |
|---|---|
| 1 | length of the text field: must be 248 |
| 1 | kind of colour map: not used, should be 0 |
| 1 | picture type: must be 130 |
| 5 | description of the colour map: not used, should be 0 |
| 2 | left edge: not used, should be 0 |
| 2 | lower edge: not used, should be 0 |
| 2 | width in pixels |
| 2 | height in pixels |
| 1 | bits per pixel: must be 32 |
| 1 | flags: not used, should be 0 |
| 248 | text field: used by the FEP when it prints, should be all zeros |
| variable | colour map, if there is one |
| width × height × 4 | pixels |

A pixel has four bytes, in the order cyan, magenta, yellow, black. 0 means no ink. Nothing is packed. The manual does not say in which order the rows come. In TGA files, numbers of two bytes have the low byte first.

## Open questions and notes

None recorded yet.

## Sources

- Date: the manual, 13 February 1990
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/IRIS_CMYK_Front_End_Processor_CT), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 217
- <http://bitsavers.informatik.uni-stuttgart.de/pdf/irisGraphics/01703-201_Reference_Manual_IRIS_Series_3000_Front_End_Processor_Feb_1990.pdf>
- [Reference manual: IRIS Series 3000 Front End Processor](https://archive.org/details/bitsavers_irisGraphiManualIRISSeries3000FrontEndProcessorFeb_12601628)
- [Image Alchemy user's manual, version 1.11](https://archive.org/details/manualzilla-id-5894277), Handmade Software, 1998
- Iris/CT: [MacUser, September 1992](https://archive.org/details/MacUser9209September1992); [Total Integration's downloads](https://web.archive.org/web/20011022035226/http://www.totalint.com:80/support/downloads.asp), 2001
