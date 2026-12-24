---
id: wilcom-emb-embroidery
name: "Wilcom EMB embroidery"
also_known_as: ["EMB"]
kinds: ["vector", "raster"]
extensions: ["emb"]
mime_types: []
platforms: ["Windows"]
developers: ["Wilcom"]
first_released: "1996"
date_basis: "maker's page"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["specification", "reverse engineering"]
---

# Wilcom EMB embroidery

The working file of Wilcom EmbroideryStudio, and later of Hatch and of Janome's Digitizer. It keeps the shapes with their stitch settings, the finished stitches, thread colours, lettering and artwork together, so that the design can still be changed. Wilcom says that it came in 1996 and was the first of its kind.

Only the outside is known. The preview pictures, the thread list and some figures can be read; the shapes and stitches can't.

## How to recognise it

It is an OLE2 compound file (`D0 CF 11 E0 A1 B1 1A E1`), as many other formats are. The names of the streams tell: `AUX_INFO`, `Contents`, `DesignDocument`, `DESIGN_ICON`, `TRUEVIEW_ICON` and `WilcomDesignInformationDDD`. [Bernina ART](../b/bernina-art-embroidery.md) has almost the same ones.

[TrID](https://github.com/Papyrus7914/TrId2-file-type-identifier/blob/04ad7159f266b5e94de2215ea876a8b6a8fef49f/database/%28emb%29%20%28application_octet-stream%29%20EMB%20Wilcom%20Design%20embroidery%20file.yaml) wants `Root Entry` at byte 512, `AUX_INFO` at 640 and `Contents` at 768, and property names such as "NUMBER OF STITCHES" further on. For ART it wants `Root Entry` at 1536.

## Versions and variants

Newer programs can also save files for older ones; the Web API goes back to version e2. The names of some sample files end in e1, e15, e18, e2 and e2006. All have the same streams in the same order.

The number at byte 5 of `AUX_INFO` tells them apart. This is our own reading, from the 15 [EmbroidePy samples](https://github.com/EmbroidePy/samples/tree/6e65f1ae8599b1e04d3e082aae1b86abed52ec9e): files of one kind all have the same number, and it rises from the oldest to the newest.

| End of the file name | Number at byte 5 | First number | `AUX_INFO` | `Contents`, unpacked |
|---|---|---|---|---|
| e2006 | 58275260 | 3 | 9 bytes | 11,578 |
| e1 | 58275370 | 3 | 9 bytes | 21,112 |
| e15 | 58275476 | 3 | 9 bytes | 21,513 |
| e18 | 58275594 | 3 | 9 bytes | 22,141 |
| e2 | 58275695 | 1 | 17 bytes | 48,309 |
| none | 58275972 | 1 | 17 bytes | 51,019 |

## What opens it

| Program | What it does |
|---|---|
| [Wilcom EmbroideryStudio](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-5.htm) | reads and writes |
| [Wilcom Truesizer](https://wilcom.com/workspace) (free, needs an account) | reads, and writes machine formats |
| [Wilcom Embroidery Web API](https://apiguide.wilcom.com/documents/api-interface-specification/supported-formats/embroidery-formats/) | reads and writes |
| [Hatch Embroidery](https://hatchembroidery.com/free-trial) | reads and writes, older kinds too |
| [BERNINA embroidery software](https://softwarehelp.bernina.com/en/MainHelp/PART_Basics/assets/assets-3.htm) | reads and writes |
| [Embird](https://www.embird.net/sw/embird/formats.htm) | lists "Wilcom version 6" |
| [emb-viewer](https://github.com/pgTech123/emb-viewer/blob/b2366838c7f48c0cf39e3bb374e15cf2348d632a/emb.js) (JavaScript, AI-written) | shows the pictures, the thread list and the title; no shapes or stitches |

This comes from the tool's own source, documentation or format list. Whether the programs work hasn't been tested.

## Documentation

No description by Wilcom was found.

- [embroidery-ksy: `wilcom_emb`](https://github.com/broideryfab/embroidery-ksy/blob/6e7c33ec64c71575284d012bc65e203f6a67ff7e/formats/wilcom_emb/README.md): the streams and properties of 15 files
- [emb-viewer](https://github.com/pgTech123/emb-viewer/blob/b2366838c7f48c0cf39e3bb374e15cf2348d632a/emb.js): the thread list
- [Wilcom's Web API guide](https://apiguide.wilcom.com/documents/api-interface-specification/supported-formats/embroidery-formats/): what a design holds, in words

## Samples

- [EmbroidePy samples](https://github.com/EmbroidePy/samples/tree/6e65f1ae8599b1e04d3e082aae1b86abed52ec9e) (MIT): 15 files with known designs, most of them also there as DST and other stitch formats

## Original software

- [EmbroideryStudio](https://wilcom.com/embroiderystudio/trial): trial version

## Related formats

- [Bernina ART](../b/bernina-art-embroidery.md) and [Janome JAN](../j/janome-jan-embroidery.md): design files of programs that Wilcom made for others
- [Wilcom's older and special files](../w/wilcom-esd-inp-embroidery.md): ESD, INP, EMC, EMX, ESL and ESS
- [Wilcom templates](../w/wilcom-embroidery-templates.md) and [Wilcom fonts](../w/wilcom-esa-embroidery-font.md)

## Technical specification

An OLE2 file of version 3 with sectors of 512 bytes. The samples have these entries, in this order:

| Name | Content |
|---|---|
| `Root Entry` | |
| `AUX_INFO` | 9 or 17 bytes, see below |
| `Contents` | size and zlib data; 11 to 51 KB when unpacked. Mostly settings, see below |
| `DesignDocument` | 3.8 to 10 KB that look random and aren't zlib. Probably the design, see below |
| `\5SummaryInformation` | the usual OLE properties, with the name of the design as title |
| `\5WilcomDesignInformationDDD` | OLE properties of Wilcom's own, see below |
| `DESIGN_ICON` | size and zlib data: a BMP of 100 × 100 pixels in 256 colours |
| `TRUEVIEW_ICON` | size and zlib data: a JPEG |

"Size" is a 4-byte number, low byte first: the length of the data when unpacked.

emb-viewer also looks for a stream `CorelDocument`, a ZIP file with the picture `previews/thumbnail.png` in it.

### AUX_INFO, Contents and DesignDocument

Our own reading of the 15 samples. Numbers have their low byte first.

| Offset in `AUX_INFO` | Size | Meaning |
|---|---|---|
| 0 | 4 | 1 or 3, see the versions above |
| 4 | 1 | 0 |
| 5 | 4 | number that goes with the version |
| 9 | 4 | only in the longer kind: 3 |
| 13 | 4 | only in the longer kind: differs from file to file. Not known |

`Contents` is nearly the same in all files of one version: designs that look nothing alike differ there in 5 to 10 bytes. So it can't hold the shapes or stitches. It has names such as "Colorway 1" and "Pure Cotton" in 16-bit text, which fits settings.

That leaves `DesignDocument` as the likely place of the design. Its bytes are spread as evenly as in encrypted or packed data, and two files have almost no bytes in common, not even at the start. The way [Bernina ART](../b/bernina-art-embroidery.md) hides its zlib data (XOR with one value, then a turn of the bits) was tried with every value and every turn, and none gave zlib data.

### Design information

One section of properties, with a list of names in property 0. The names are those in the file:

| Number | Name | Type |
|---|---|---|
| 3 | number of colours | integer |
| 4 | number of stops | integer |
| 5 | number of trims | integer |
| 6 | number of stitches | integer |
| 7 | number of objects | integer |
| 8, 9 | thread length, bobbin length | double |
| 10 to 13 | design left, right, up, down | integer and double |
| 14, 15 | end x, end y | integer |
| 16, 17 | design height, width | double |
| 18 | sequence list | bytes |
| 19 | embroidery machine name | text |
| 20 | unit conversion info | bytes |
| 21 | number of funtions in the file (spelled so) | integer |
| 22, 23 | shortest, longest stitch in design | integer |
| 24 | number of jumps per trim | integer |
| 25 | intended version | bytes |
| 26 | none | integer |
| 27 | number of colour changes | integer |
| 28 | actual creator version | bytes |
| 29 | filetype | integer, 32 in the samples |
| 30 | infostore | bytes |
| 31 | fabricthickness | integer, 180 in the samples |
| 32 | adjustbobbin | integer, 100 in the samples |

The units aren't known, and nobody has checked the figures against the designs. For one design EMB counts 156 stitches where the DST file has 30.

### Thread list

emb-viewer finds the threads as text inside the design information, one line for each. Tabs part the fields:

| Field | Meaning |
|---|---|
| 1 | number |
| 2 | not known |
| 3 | empty |
| 4 | stitches in this colour |
| 5 | length of thread |
| 6 | not known |
| 7 | name of the thread |
| 8 | make |
| 9 | not known |
| 10 | colour as one number, red in the lowest byte, then green and blue |

## Open questions and notes

- How `DesignDocument` is packed or encrypted.
- What the last number of `AUX_INFO` is for.
- Properties 25 and 28, "intended version" and "actual creator version", start the same in all 15 samples, so they don't tell for which version a file was saved.
- Large designs may have more sectors than the samples; a reader should follow the OLE2 chains and look streams up by name, not by place.

## Sources

- Date: https://wilcom.com/about (1996)
- [embroidery-ksy: `wilcom_emb`](https://github.com/broideryfab/embroidery-ksy/blob/6e7c33ec64c71575284d012bc65e203f6a67ff7e/formats/wilcom_emb/README.md)
- [emb-viewer source](https://github.com/pgTech123/emb-viewer/blob/b2366838c7f48c0cf39e3bb374e15cf2348d632a/emb.js)
- [Wilcom: Wilcom file formats](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-5.htm)
- [Wilcom's Web API guide](https://apiguide.wilcom.com/documents/api-interface-specification/supported-formats/embroidery-formats/)
- [BERNINA: design files](https://softwarehelp.bernina.com/en/MainHelp/PART_Basics/assets/assets-3.htm)
- [Janome Australia: saving files for Janome machines](https://janome.com.au/saving-files-for-janome-embroidery-machines/)
- [TrID definition for `.emb`](https://github.com/Papyrus7914/TrId2-file-type-identifier/blob/04ad7159f266b5e94de2215ea876a8b6a8fef49f/database/%28emb%29%20%28application_octet-stream%29%20EMB%20Wilcom%20Design%20embroidery%20file.yaml)
