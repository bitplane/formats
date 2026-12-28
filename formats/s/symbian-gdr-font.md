---
id: symbian-gdr-font
name: "Symbian bitmap font (GDR)"
also_known_as: ["GDR", "EPOC font store file"]
kinds: ["font"]
extensions: ["gdr"]
mime_types: []
platforms: ["Symbian"]
developers: ["Symbian", "Nokia"]
first_released: "<=2002"
date_basis: "sourced limit: the dates of the .gdr files on a development kit"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "documentation"]
---

# Symbian bitmap font (GDR)

Bitmap fonts of phones with Symbian. One file can hold several typefaces in several sizes.

## How to recognise it

The first 16 bytes are the same in all files:

| Offset | Bytes | Meaning |
|---|---|---|
| 0 | `37 00 00 10` | a Symbian file store |
| 4 | `39 00 00 10` | with fonts in it |
| 8 | `00 00 00 00` | |
| 12 | `53 38 39 47` | the same in all four samples |

Other Symbian files start with the same four bytes.

## Versions and variants

The version is a number in the file:

| Version | Notes |
|---|---|
| 39 | the source calls it the version of the Nokia 7650 |
| 41 | sizes have no added measures |
| 42 | five more measures for each size, such as the height of capitals |

The font store of Symbian refuses other versions below 41.

## What opens it

| Program | What it does |
|---|---|
| Symbian font store | the part of Symbian that loads the fonts; its source is open |

## Documentation

- [Font store: `FNTBODY.CPP`](https://github.com/SymbianSource/oss.FCL.sf.os.textandloc/blob/59666d6704fee305b0fdd74974f7b4f42659c6a6/fontservices/fontstore/src/FNTBODY.CPP): reads the file
- [Font store: `FNTBODY.H`](https://github.com/SymbianSource/oss.FCL.sf.os.textandloc/blob/59666d6704fee305b0fdd74974f7b4f42659c6a6/fontservices/fontstore/src/FNTBODY.H): the fixed numbers
- [Font store: `FNTSTORE.CPP`](https://github.com/SymbianSource/oss.FCL.sf.os.textandloc/blob/59666d6704fee305b0fdd74974f7b4f42659c6a6/fontservices/fontstore/src/FNTSTORE.CPP): lists of sizes and typefaces
- [Font store: `FntstoreTest.iby`](https://github.com/SymbianSource/oss.FCL.sf.os.textandloc/blob/59666d6704fee305b0fdd74974f7b4f42659c6a6/fontservices/fontstore/group/FntstoreTest.iby): where the fonts lie on a phone

## Samples

- [`eon14.gdr`](https://github.com/SymbianSource/oss.FCL.sf.os.textandloc/blob/59666d6704fee305b0fdd74974f7b4f42659c6a6/fontservices/referencefonts/bitmap/fntfiles/eon14.gdr), version 41
- [`CEUROPE.GDR`](https://github.com/SymbianSource/oss.FCL.sf.os.textandloc/blob/59666d6704fee305b0fdd74974f7b4f42659c6a6/fontservices/fontstore/tfs/CEUROPE.GDR), version 39
- [`clearlyu.gdr`](https://github.com/SymbianSource/oss.FCL.sf.os.textandloc/blob/59666d6704fee305b0fdd74974f7b4f42659c6a6/textrendering/textformatting/testfont/clearlyu.gdr), version 41
- [`TLinkedFont1.gdr`](https://github.com/SymbianSource/oss.FCL.sf.os.textandloc/blob/59666d6704fee305b0fdd74974f7b4f42659c6a6/fontservices/fontstore/tfs/fonts/TLinkedFont1.gdr) and its text form [`TLinkedFont1.GD`](https://github.com/SymbianSource/oss.FCL.sf.os.textandloc/blob/59666d6704fee305b0fdd74974f7b4f42659c6a6/fontservices/fontstore/tfs/fonts/TLinkedFont1.GD)
- [EPOC32 C++ SDK](https://archive.org/details/epoc32-cpp-sdk), Psion, release 5: [`EON14.GDR`](https://archive.org/download/epoc32-cpp-sdk/epoc32-cpp-sdk.iso/EPOC32%2FRelease%2FWINS%2FRel%2FZ%2FSystem%2FFonts%2FEON14.GDR) (209,993 bytes) and [`UNICODE.GDR`](https://archive.org/download/epoc32-cpp-sdk/epoc32-cpp-sdk.iso/Eikon%2Fgroup%2FUNICODE.GDR) (2,613,939)

## Original software

- [EPOC32 C++ SDK](https://archive.org/details/epoc32-cpp-sdk), Psion, release 5, files of 2002, Windows; the kit for the system that Symbian grew out of
- [S60 3rd Edition SDK](https://archive.org/details/S603rdSDKV1.0), Nokia, 2006, Windows. Its files were not looked through

## Related formats

- [Glyph Bitmap Distribution Format (BDF)](../g/glyph-bitmap-distribution-format.md): the letters lie beside the samples in this form
- [EPOC MBM](../e/epoc-mbm.md): pictures of the same system

## Technical specification

Numbers are little-endian. In the samples the head lies at 20:

| Offset | Size | Meaning |
|---|---|---|
| 16 | 4 | place of the head |
| 20 | 4 | version |
| 24 | 4 | number of this font file (UID) |
| 28 | 4 | shape of a point, 1000 for square ones in the samples |
| 32 | 4 | place of the list of fonts |

The list of fonts has first the sizes and then the typefaces. Each size has:

1. its number, slope, weight, and whether letters differ in width
2. heights and widths in points, one byte each
3. the way the letters are packed
4. places of the tables with measures
5. ranges of characters: first, last, and the places of a table and of the bitmap

## Open questions and notes

- In the list of files for a test phone, the fonts lie in `Resource\Fonts`.
- The files `.gd` are text and describe which bitmap fonts make up a typeface.
- The files of EPOC release 5 have the same ending. Whether they have the same version of the layout as later Symbian phones was not checked.

## Sources

- [Font store: `FNTBODY.CPP`](https://github.com/SymbianSource/oss.FCL.sf.os.textandloc/blob/59666d6704fee305b0fdd74974f7b4f42659c6a6/fontservices/fontstore/src/FNTBODY.CPP)
- [Font store: `FNTBODY.H`](https://github.com/SymbianSource/oss.FCL.sf.os.textandloc/blob/59666d6704fee305b0fdd74974f7b4f42659c6a6/fontservices/fontstore/src/FNTBODY.H)
- [Font store: `FNTSTORE.CPP`](https://github.com/SymbianSource/oss.FCL.sf.os.textandloc/blob/59666d6704fee305b0fdd74974f7b4f42659c6a6/fontservices/fontstore/src/FNTSTORE.CPP)
- [Font store: `FntstoreTest.iby`](https://github.com/SymbianSource/oss.FCL.sf.os.textandloc/blob/59666d6704fee305b0fdd74974f7b4f42659c6a6/fontservices/fontstore/group/FntstoreTest.iby)
- Date: [EPOC32 C++ SDK](https://archive.org/details/epoc32-cpp-sdk): its `.gdr` files are dated 15 April 2002
