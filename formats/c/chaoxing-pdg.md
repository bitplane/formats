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
needs: ["date", "original software", "reverse engineering"]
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
| 64 to 68 | Encrypted by the reading program itself after the download, tied to the hard disk of that computer | [notes by the author of Pdg2Pic](https://github.com/windilt/pdg2pdf-python/blob/c39ea86111797591858bb24fbf382991b1de9b13/docs/ref-blog.txt) |
| FF | What the maker's program leaves of a page of kind A0 to AF after download: destroyed | [the same notes](https://github.com/windilt/pdg2pdf-python/blob/c39ea86111797591858bb24fbf382991b1de9b13/docs/ref-blog.txt) |

## What opens it

| Program | What it does |
|---|---|
| [pdg_decoder](https://github.com/100apps/pdg_decoder/blob/aa6f00258534e537f1be06223fb4aee2772e3546/pdg_decoder.py) | turns pages into BMP or takes out the picture inside; by its own words not all files work, and it was translated from the maker's Windows library with the help of an AI tool |
| [PDGViewer](https://github.com/phoenine/PDGViewer/blob/f1a34c7acc6bdd255af67f719bf42cd7a3edb479/README.md) | shows whole books in the browser and turns them into PDF; reads kinds 00 and 02. Its own part is open, but the decoder in it is a compiled program without public source |
| [pdg2pdf](https://github.com/windilt/pdg2pdf-python/blob/c39ea86111797591858bb24fbf382991b1de9b13/pdg2pdf.py) by windilt (Python and a compiled part) | turns books into PDF; by its own words all kinds. Made by taking apart the Windows program Pdg2Pic; it also tries about 700 passwords on locked archives |
| [pdg2pdf-android](https://github.com/52nfw/pdg2pdf-android/tree/78038ec0e9d3169d4c6f72182ee7c8ff03c735c3) (Python, C and Rust, mostly written by AI) | turns books into PDF on Android; tries 61,366 known passwords on locked ZIP archives |
| [pdg2pdf_open](https://github.com/bj5/pdg2pdf_open/tree/a46a73a9603f0c3ee6bac8e15a13bba67fe42fe1) (Python) | turns kinds 00 and 02 into PDF, with title and bookmarks |
| [PDGReader](https://github.com/ITBBOOK/PDGReader/tree/b75634c624ab9a3a92379c7dde5dbf0d2f2926af) (Android) | reads books of pictures and of text |
| [pdg-decoder](https://github.com/100apps/pdg-decoder/tree/da7a51b195aab2e56a8fa6023be482b35a17f75f) | program for Windows that decrypts files and folders |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Report on taking apart Pdg2Pic](https://github.com/windilt/pdg2pdf-python/blob/c39ea86111797591858bb24fbf382991b1de9b13/docs/analysis-report.md) (in Chinese, 2026): header, keys, cipher and the kinds. It looks as if it was made with the help of AI tools.
- [Notes by Ma Jian](https://github.com/windilt/pdg2pdf-python/blob/c39ea86111797591858bb24fbf382991b1de9b13/docs/ref-blog.txt) (in Chinese, from 2006 on), who wrote Pdg2Pic: the history of the kinds and what is inside them.
- [pdg_decoder.py](https://github.com/100apps/pdg_decoder/blob/aa6f00258534e537f1be06223fb4aee2772e3546/pdg_decoder.py): the decoder from which the header and the packing below are taken.
- [PDGViewer](https://github.com/phoenine/PDGViewer/blob/f1a34c7acc6bdd255af67f719bf42cd7a3edb479/README.md) and [the notice on its decoder](https://github.com/phoenine/PDGViewer/blob/f1a34c7acc6bdd255af67f719bf42cd7a3edb479/THIRD-PARTY-NOTICE.md) (in Chinese): which kinds it reads, and what comes out.

## Samples

- [Test pages of pdg_decoder](https://github.com/100apps/pdg_decoder/tree/aa6f00258534e537f1be06223fb4aee2772e3546/tests/pdg_files)

## Original software

- `PdgView.dll` and `PdgThumbViewer_Ext_x64.dll`, two Windows libraries, are in [the repository of pdg_decoder](https://github.com/100apps/pdg_decoder/tree/aa6f00258534e537f1be06223fb4aee2772e3546), with [a script that decodes pages with PdgView.dll](https://github.com/100apps/pdg_decoder/blob/aa6f00258534e537f1be06223fb4aee2772e3546/pdg_dll_decoder.py)

They were not opened for this page. The maker's reading program SSReader wasn't found at the Internet Archive, and its own site didn't answer.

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

**Encryption.** Kind 01 combines the data with a fixed short text by exclusive or. Kinds 02 to 05 use a block cipher on 16 bytes at a time; its key is the MD5 sum of the 48 bytes at 64. In kinds 03 to 05 the first 8 bytes of the key are combined with a fixed word by exclusive or. pdg_decoder and the report on Pdg2Pic give the same words:

| Kind | Word |
| --- | --- |
| 01 | `3.141592`, used on the data itself, over and over |
| 02 | none |
| 03 | `SUPERSTA`, the start of `SUPERSTAR4PDG2.0` |
| 04 | `SSREADER` |
| 05 | `e#fgF%3*` |

The cipher is close to XTEA, but works on four numbers of 4 bytes, v0 to v3, with the key a, b, c, d, all with the low byte first. The sum s begins at E3779B90 (hex). Each of the 16 rounds is:

```
v3 -= ((v0 << 4) + c) ^ (s + v0) ^ ((v0 >> 5) + b)
v2 -= ((v3 << 4) + a) ^ (s + v3) ^ ((v3 >> 5) + d)
v1 -= ((v2 << 4) + c) ^ (s + v2) ^ ((v2 >> 5) + d)
v0 -= ((v1 << 4) + a) ^ (s + v1) ^ ((v1 >> 5) + b)
s  += 61C88647
```

In kinds 11 to 1C the places of the changed bytes are worked out from the header. In kinds A0 to AF the first 16 of every 32 bytes are encrypted, 17 times. The tables for both are in pdg_decoder.

**Picture.** After that the data is one of these:

- A whole picture file: JPEG, DjVu, PNG, GIF, TIFF or BMP. It is known by its own first bytes.
- A black-and-white page without a header of its own, packed with the codes of CCITT Group 4, highest bit first.

**Black-and-white pages.** The codes for the modes and for the lengths of runs are those of Group 4. The colours are the other way round: runs with the codes for "white" are black on the page. The first row is compared with a row of the page's white. The decoder gives out the rows from top to bottom.

## Open questions and notes

- The sources don't agree on the newer kinds. pdg_decoder decrypts 11 to 1C and A0 to AF. The report says that the pages of kinds 11, AA and AB which it tested, more than a thousand, had no encryption at all, and that 64 to 68 are encrypted like kind 03. The author of Pdg2Pic calls all three groups harder than the first one. Test pages would settle it.
- Kinds 02 and 03 usually hold black-and-white pages, 04 JPEG and 05 DjVu, according to the author of Pdg2Pic. A page can also have several layers, with text below and coloured pictures on top. How such a page is built isn't described.
- The decoder follows a row in a simpler way than the Group 4 standard when a run edge moves by two or three pixels. Whether the format or the decoder differs there isn't known.
- Whole books often come in ZIP archives with a password. The tools above carry lists of known passwords.

## Sources

- Date: no source
- [Report on taking apart Pdg2Pic](https://github.com/windilt/pdg2pdf-python/blob/c39ea86111797591858bb24fbf382991b1de9b13/docs/analysis-report.md), [`pdg2pdf.py`](https://github.com/windilt/pdg2pdf-python/blob/c39ea86111797591858bb24fbf382991b1de9b13/pdg2pdf.py) and [the notes by Ma Jian](https://github.com/windilt/pdg2pdf-python/blob/c39ea86111797591858bb24fbf382991b1de9b13/docs/ref-blog.txt)
- READMEs of [pdg2pdf-android](https://github.com/52nfw/pdg2pdf-android/blob/78038ec0e9d3169d4c6f72182ee7c8ff03c735c3/README.md), [pdg2pdf_open](https://github.com/bj5/pdg2pdf_open/blob/a46a73a9603f0c3ee6bac8e15a13bba67fe42fe1/README.md), [PDGReader](https://github.com/ITBBOOK/PDGReader/blob/b75634c624ab9a3a92379c7dde5dbf0d2f2926af/README.md), [pdg-decoder](https://github.com/100apps/pdg-decoder/blob/da7a51b195aab2e56a8fa6023be482b35a17f75f/README.md) and [pdg_decoder](https://github.com/100apps/pdg_decoder/blob/aa6f00258534e537f1be06223fb4aee2772e3546/README.md)
- [pdg_decoder.py](https://github.com/100apps/pdg_decoder/blob/aa6f00258534e537f1be06223fb4aee2772e3546/pdg_decoder.py)
- [PDGViewer](https://github.com/phoenine/PDGViewer/blob/f1a34c7acc6bdd255af67f719bf42cd7a3edb479/README.md)
- [the notice on its decoder](https://github.com/phoenine/PDGViewer/blob/f1a34c7acc6bdd255af67f719bf42cd7a3edb479/THIRD-PARTY-NOTICE.md)
