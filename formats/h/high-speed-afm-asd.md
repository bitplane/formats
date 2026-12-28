---
id: high-speed-afm-asd
name: "ASD (high-speed atomic force microscope)"
also_known_as: ["ASD"]
kinds: ["scientific or geospatial"]
extensions: ["asd"]
mime_types: []
platforms: []
developers: []
first_released: "<=2017"
date_basis: "sourced limit: the first commits of the library libasd"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "original software", "documentation", "developer"]
---

# ASD (high-speed atomic force microscope)

Films from high-speed atomic force microscopes, which take many small pictures of a surface each second. A file holds one or two channels with the same number of frames.

## How to recognise it

There is no signature. The file starts with its version, 0, 1 or 2, as a 32-bit little-endian number. The two channels are given by the letters `TP` for height, `ER` for the error signal and `PH` for the phase. The extension is `.asd`.

## Versions and variants

| Version | Differences |
|---|---|
| 0 | the channel codes take 2 bytes each, and many numbers have 16 bits |
| 1 | most numbers have 32 bits, and the fields are in another order |
| 2 | like 1, with the number of frames once more, settings of the feed-forward control and a colour map |

## What opens it

| Program | What it does |
|---|---|
| [libasd](https://github.com/ToruNiina/libasd) | library in C++ and Python that reads the files |
| [AFMReader](https://github.com/AFM-SPM/AFMReader/blob/0bface03ce384b58550af3267ee84b320034a665/AFMReader/asd.py) | reads |
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads in part. Its list calls the support unfinished |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [libasd](https://github.com/ToruNiina/libasd/blob/b7b051f3f7598815c6a6f0d2f5f9dac27068a870/libasd/read_header.hpp), the headers of the three versions
- [asd.py](https://github.com/AFM-SPM/AFMReader/blob/0bface03ce384b58550af3267ee84b320034a665/AFMReader/asd.py), the reader of AFMReader
- [asdfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/asdfile.c), Gwyddion's reader, in a copy of its source on GitHub

## Samples

- In the tests of AFMReader: [sample_0.asd](https://github.com/AFM-SPM/AFMReader/blob/0bface03ce384b58550af3267ee84b320034a665/tests/resources/sample_0.asd) (37,233,763 bytes), [sample_1.asd](https://github.com/AFM-SPM/AFMReader/blob/0bface03ce384b58550af3267ee84b320034a665/tests/resources/sample_1.asd) (31,532,819 bytes), [extra_sample.asd](https://github.com/AFM-SPM/AFMReader/blob/0bface03ce384b58550af3267ee84b320034a665/tests/resources/extra_sample.asd) (16,781,539 bytes)

## Original software

The program was not found for download. RIBM, a maker of such microscopes in Japan, describes [UMEX](https://www.ribm.co.jp/equipment_d/equipment/umex_oti/sub_umex), newer software for measuring with them, in Japanese; the page does not speak of `.asd`.

## Related formats

None known.

## Technical specification

From the sources of libasd, AFMReader and Gwyddion. Numbers are little-endian.

**Header, version 0**:

| Contents | Type |
|---|---|
| version | 32 bits |
| first and second channel | 2 × 2 bytes |
| length of the header and of a frame header | 2 × 32 bits |
| length of the operator's name, place and length of the comment | 3 × 32 bits |
| width and height in pixels | 2 × 16 bits |
| width and height of the area in nm | 2 × 16 bits |
| time for one frame in ms | 32-bit float |
| extension of the z piezo in nm/V, gain | 2 × 32-bit float |
| code for the range of the converter, number of its bits | 2 × 32 bits |
| flag for averaged pixels, number of them | byte, 32 bits |
| unused | 16 bits |
| year, then month, day, hour, minute, second | 16 bits, 5 bytes |
| rounding in x and y | byte |
| largest range in x and y | 2 × 32-bit float |
| unused | 3 × 32 bits |
| number of frames recorded and in the file | 2 × 32 bits |
| number of the microscope | 32 bits |
| number of the file | 16 bits |
| operator's name | text |
| sensitivity of the z sensor and of the phase | 2 × 32-bit float |
| scan direction | 32 bits |
| comment | text |

**Header, version 1**: version, length of the header and of a frame header, code of the text encoding, lengths of name and comment, the two channels with 4 bytes each, numbers of frames, scan direction, number of the file, width and height in pixels and nm, all with 32 bits. Then come the flag for averaging (byte) and its number, the date as six 32-bit numbers, the rounding in x and y (2 bytes), the time for a frame, the two sensitivities, an offset, 12 unused bytes, the number of the microscope, the code and the bits of the converter, the largest ranges, the piezo extensions in x, y and z, the gain, the name and the comment.

**Frames**: all frames of the first channel, then all frames of the second. Each has a header of 32 bytes: number (32 bits), largest and smallest value, offset in x and y (16 bits each), tilt in x and y (32-bit float), a flag for the laser (byte) and 11 unused bytes. Then come width × height values of 16 bits.

**From values to volts**: the code of the converter gives its range:

| Code | Range |
|---|---|
| 1, 2, 4 | 0 to 1, 2.5 or 5 V |
| 0x10000, 0x20000, 0x40000 | -1 to 1, -2.5 to 2.5 or -5 to 5 V |

For the ranges with both signs, libasd and AFMReader both use range - 2 × range × value / 2^bits.

## Open questions and notes

The readers do not agree on the ranges from 0 up. libasd uses range × value / 2^bits, while AFMReader has a minus sign there. Gwyddion does not decode the code of the range, and its source calls the resulting heights wrong. It also says that the length of the header is given wrongly in version 0.

## Sources

- Date: [history of libasd](https://github.com/ToruNiina/libasd/commits/b7b051f3f7598815c6a6f0d2f5f9dac27068a870)
- [Gwyddion's list of formats](https://gwyddion.net/documentation/user-guide-en/file-formats.html)
- [libasd](https://github.com/ToruNiina/libasd/blob/b7b051f3f7598815c6a6f0d2f5f9dac27068a870/libasd/read_header.hpp)
- [asd.py](https://github.com/AFM-SPM/AFMReader/blob/0bface03ce384b58550af3267ee84b320034a665/AFMReader/asd.py)
- [asdfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/asdfile.c)
