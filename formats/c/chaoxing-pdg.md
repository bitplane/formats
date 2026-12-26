---
id: chaoxing-pdg
name: "Chaoxing PDG page"
also_known_as: ["SSReader document", "Superstar PDG"]
kinds: ["raster", "fax or scanned page"]
extensions: ["pdg"]
mime_types: []
platforms: ["Windows"]
developers: ["Chaoxing"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "AI-written decoder only"
status: researched
needs: ["date", "samples", "documentation", "reverse engineering"]
---

# Chaoxing PDG page

One scanned page of a book from the Chinese digital library Chaoxing ("Superstar"). A book is a folder with one `.pdg` file for each page, often several hundred. The files were made for the company's own program SSReader. A short header stands before the picture, and in most kinds of file the picture is encrypted in part or as a whole.

## How to recognise it

The file starts with `HH` and has at least 140 bytes. A file named `.pdg` without `HH` may be an ordinary picture, such as a JPEG or a DjVu page, under that ending.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| 00 | Not encrypted | [pdg_decoder](https://github.com/100apps/pdg_decoder/blob/aa6f00258534e537f1be06223fb4aee2772e3546/pdg_decoder.py) |
| 01 to 05 | The whole picture is encrypted | [pdg_decoder](https://github.com/100apps/pdg_decoder/blob/aa6f00258534e537f1be06223fb4aee2772e3546/pdg_decoder.py) |
| 10 | Only width and height are scrambled | [pdg_decoder](https://github.com/100apps/pdg_decoder/blob/aa6f00258534e537f1be06223fb4aee2772e3546/pdg_decoder.py) |
| 11 to 1C | Some of the first 512 bytes of the picture are changed or exchanged | [pdg_decoder](https://github.com/100apps/pdg_decoder/blob/aa6f00258534e537f1be06223fb4aee2772e3546/pdg_decoder.py) |
| A0 to AF | Small pieces of the first 544 bytes of the picture are encrypted | [pdg_decoder](https://github.com/100apps/pdg_decoder/blob/aa6f00258534e537f1be06223fb4aee2772e3546/pdg_decoder.py) |

## What opens it

| Program | What it does |
|---|---|
| [pdg_decoder](https://github.com/100apps/pdg_decoder/blob/aa6f00258534e537f1be06223fb4aee2772e3546/pdg_decoder.py) | turns pages into BMP or takes out the picture inside; by its own words not all files work, and it was translated from the maker's Windows library with the help of an AI tool |
| [PDGViewer](https://github.com/phoenine/PDGViewer/blob/f1a34c7acc6bdd255af67f719bf42cd7a3edb479/README.md) | shows whole books in the browser and turns them into PDF; reads kinds 00 and 02. Its own part is open, but the decoder in it is a compiled program without public source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [pdg_decoder.py](https://github.com/100apps/pdg_decoder/blob/aa6f00258534e537f1be06223fb4aee2772e3546/pdg_decoder.py): the decoder from which the header and the packing below are taken.
- [PDGViewer](https://github.com/phoenine/PDGViewer/blob/f1a34c7acc6bdd255af67f719bf42cd7a3edb479/README.md) and [the notice on its decoder](https://github.com/phoenine/PDGViewer/blob/f1a34c7acc6bdd255af67f719bf42cd7a3edb479/THIRD-PARTY-NOTICE.md) (in Chinese): which kinds it reads, and what comes out.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [DjVu](../d/djvu.md), another format for scanned books, also found inside these files.
- [CCITT Group 4](../c/ccitt-group-4.md), whose codes the black-and-white pages use.

## Technical specification

**Header, 140 bytes, low byte first.** The known fields:

| Offset | Size | Content |
| --- | --- | --- |
| 0 | 2 | `HH` |
| 2 | 1 | If 1, kinds that are not in the table above are encrypted in the way of kind 03 |
| 15 | 1 | Kind, see the table above |
| 16 | 2 | Width |
| 18 | 2 | Height |
| 20 | 1 | 24 for a colour picture, otherwise the page is black and white |
| 24 | 4 | Offset of the picture data |
| 28 | 4 | Length of the picture data |
| 56 | 2 | If the first byte isn't 0, a further step of encryption comes before all others |
| 64 | 48 | Text from which the key of kinds 02 to 05 is made |
| 104 | 4 | Kind 10: number with which width and height are scrambled |

In kind AB width and height have changed places. For kinds AA and AC the decoder takes 1,120 × 1,568 for the page. The meaning of the other bytes isn't known.

**Encryption.** Kind 01 combines the data with a fixed short text by exclusive or. Kinds 02 to 05 use a block cipher on 16 bytes at a time; its key is the MD5 sum of the 48 bytes at 64, changed in kinds 03 to 05 with a fixed word. In kinds 11 to 1C the places of the changed bytes are worked out from the header. In kinds A0 to AF the first 16 of every 32 bytes are encrypted, 17 times. The fixed values are in the source and not repeated here.

**Picture.** After that the data is one of these:

- A whole picture file: JPEG, DjVu, PNG, GIF, TIFF or BMP. It is known by its own first bytes.
- A black-and-white page without a header of its own, packed with the codes of CCITT Group 4, highest bit first.

**Black-and-white pages.** The codes for the modes and for the lengths of runs are those of Group 4. The colours are the other way round: runs with the codes for "white" are black on the page. The first row is compared with a row of the page's white. The decoder gives out the rows from top to bottom.

## Open questions and notes

- Both decoders agree that kinds 00 and 02 have one bit per pixel. Everything else in the table rests on [pdg_decoder](https://github.com/100apps/pdg_decoder/blob/aa6f00258534e537f1be06223fb4aee2772e3546/pdg_decoder.py) alone.
- The decoder follows a row in a simpler way than the Group 4 standard when a run edge moves by two or three pixels. Whether the format or the decoder differs there isn't known.
- One search of the web in Chinese found no description of the header.

## Sources

- Date: no source
- [pdg_decoder.py](https://github.com/100apps/pdg_decoder/blob/aa6f00258534e537f1be06223fb4aee2772e3546/pdg_decoder.py)
- [PDGViewer](https://github.com/phoenine/PDGViewer/blob/f1a34c7acc6bdd255af67f719bf42cd7a3edb479/README.md)
- [the notice on its decoder](https://github.com/phoenine/PDGViewer/blob/f1a34c7acc6bdd255af67f719bf42cd7a3edb479/THIRD-PARTY-NOTICE.md)
