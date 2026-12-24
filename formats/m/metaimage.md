---
id: metaimage
name: "MetaImage"
also_known_as: ["MetaIO image", "MHA", "MHD"]
kinds: ["scientific or geospatial", "raster"]
extensions: ["mha", "mhd"]
mime_types: []
platforms: []
developers: ["Kitware"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples"]
---

# MetaImage

A format for medical pictures and volumes with any number of dimensions: a header in plain text, and the raw values behind it or in files of their own. It is one kind of object in the larger MetaIO format, which can also hold tubes, surfaces and other shapes.

## How to recognise it

The first lines are text of the form `Key = Value`, often `ObjectType = Image` or `NDims = 3`. The last line of the header is always `ElementDataFile = …`.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| `.mha` | header and values in one file | ITK wiki |
| `.mhd` | header only; the values are in one or more other files, often `.raw` or `.zraw` | ITK wiki |

## What opens it

| Program | What it does |
|---|---|
| ITK (C++) | reads and writes through the library MetaIO |
| MetaIO (C++) | the library itself, reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MetaIO documentation on the ITK wiki](https://itk.org/Wiki/ITK/MetaIO/Documentation): the keys, with examples.
- [MetaIO: metaImage.cxx](https://github.com/Kitware/MetaIO/blob/beeea5088e609eaa556aef120f654b14f13193c4/src/metaImage.cxx), [metaUtils.cxx](https://github.com/Kitware/MetaIO/blob/beeea5088e609eaa556aef120f654b14f13193c4/src/metaUtils.cxx) and [metaTypes.h](https://github.com/Kitware/MetaIO/blob/beeea5088e609eaa556aef120f654b14f13193c4/src/metaTypes.h): the reader, the packing and the list of types. 26 of the last 300 commits are marked as written with an AI tool.

## Samples

None recorded yet.

## Original software

- [MetaIO on GitHub](https://github.com/Kitware/MetaIO)

## Related formats

- [NRRD](../n/nrrd.md), another format with a text header and raw values.

## Technical specification

**Main keys**

| Key | Meaning |
| --- | --- |
| `ObjectType` | `Image` |
| `NDims` | Number of dimensions |
| `DimSize` | Number of values along each dimension |
| `ElementType` | Type of a value, see below |
| `ElementNumberOfChannels` | Values per pixel |
| `BinaryData` | `True` for binary values, otherwise numbers as text |
| `BinaryDataByteOrderMSB`, `ElementByteOrderMSB` | `True`: high byte first |
| `CompressedData`, `CompressedDataSize` | Whether the values are packed, and into how many bytes |
| `ElementSpacing` | Distance between the centres of two pixels along each dimension |
| `ElementSize` | Size of a pixel |
| `ElementMin`, `ElementMax` | Smallest and largest value |
| `Position`, `Orientation`, `AnatomicalOrientation` | Place and direction of the picture; `Orientation` is a matrix |
| `Modality` | Kind of scan |
| `HeaderSize` | Bytes to skip at the start of each data file; −1 means that the values are the last bytes of the file |
| `ElementDataFile` | Where the values are; must be the last key |

**Types**

| Name | Value |
| --- | --- |
| `MET_CHAR`, `MET_UCHAR` | 8-bit, with and without sign |
| `MET_SHORT`, `MET_USHORT` | 16-bit |
| `MET_INT`, `MET_UINT`, `MET_LONG`, `MET_ULONG` | 32-bit; the library also counts the two `LONG` types as 4 bytes |
| `MET_LONG_LONG`, `MET_ULONG_LONG` | 64-bit |
| `MET_FLOAT`, `MET_DOUBLE` | 32-bit and 64-bit float |

**Where the values are**

| `ElementDataFile` | Meaning |
| --- | --- |
| `LOCAL` | They begin right after this line |
| a file name | One file with all of them; its place is counted from the folder of the header |
| `LIST` | File names follow, one per line, each file with one slice. `LIST 2D` gives the number of dimensions in each file |
| a name with `%`, then three numbers | One file per slice; the number is put into the name, from the first to the last in the given steps |

**Packing.** With `CompressedData = True` the values are one zlib stream. The reader also takes gzip. Without `CompressedDataSize` everything up to the end of the file is taken as packed.

## Open questions and notes

- The meaning of `AnatomicalOrientation` changed in the early 2000s. The wiki advises to use it as ITK does: as a code of three letters worked out from the direction matrix.

## Sources

- Date: no source
- [MetaIO documentation on the ITK wiki](https://itk.org/Wiki/ITK/MetaIO/Documentation)
- [MetaIO: metaImage.cxx](https://github.com/Kitware/MetaIO/blob/beeea5088e609eaa556aef120f654b14f13193c4/src/metaImage.cxx)
- [metaUtils.cxx](https://github.com/Kitware/MetaIO/blob/beeea5088e609eaa556aef120f654b14f13193c4/src/metaUtils.cxx)
- [metaTypes.h](https://github.com/Kitware/MetaIO/blob/beeea5088e609eaa556aef120f654b14f13193c4/src/metaTypes.h)
