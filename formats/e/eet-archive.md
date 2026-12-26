---
id: eet-archive
name: "Eet archive"
also_known_as: ["EET"]
kinds: ["document, catalogue or container", "raster"]
extensions: ["eet", "edj"]
mime_types: []
platforms: ["Linux", "Unix", "Windows", "macOS"]
developers: ["Enlightenment project"]
first_released: "2000"
date_basis: "sourced: the head of [Eet.h](https://github.com/Enlightenment/efl/blob/7e1359b1aad956d247c29ffa25e7276cb2a51082/src/lib/eet/Eet.h) says it was created in 2000"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples", "specification"]
---

# Eet archive

Eet is the archive of the Enlightenment desktop and its libraries. It holds entries with a name, like a zip file, but is made for reading single entries fast. The library has its own ways to store pictures and structures of a program as entries. The [README](https://github.com/Enlightenment/efl/blob/7e1359b1aad956d247c29ffa25e7276cb2a51082/README.md) names two uses: the themes with the ending `.edj`, and the settings of the desktop and of some of its programs.

## How to recognise it

The first four bytes are

- `1E E7 0F 42` for the present version
- `1E E7 FF 00` for the old one

## Versions and variants

- **Version 2**, described below, has a dictionary of strings that all entries can share.
- **Version 1** is old. The library still reads it and asks the user to open such a file once for writing, which turns it into version 2.
- [Edje themes](../e/edje-theme.md) are Eet files with fixed names for the entries.

## What opens it

| Program | What it does |
|---|---|
| [Eet](https://github.com/Enlightenment/efl/blob/7e1359b1aad956d247c29ffa25e7276cb2a51082/src/lib/eet) (C), part of the EFL | reads and writes. Reads version 1 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Source of the archive](https://github.com/Enlightenment/efl/blob/7e1359b1aad956d247c29ffa25e7276cb2a51082/src/lib/eet/eet_lib.c)
- [Source of the picture entries](https://github.com/Enlightenment/efl/blob/7e1359b1aad956d247c29ffa25e7276cb2a51082/src/lib/eet/eet_image.c)
- [Source of the typed data](https://github.com/Enlightenment/efl/blob/7e1359b1aad956d247c29ffa25e7276cb2a51082/src/lib/eet/eet_data.c)
- [Eet.h](https://github.com/Enlightenment/efl/blob/7e1359b1aad956d247c29ffa25e7276cb2a51082/src/lib/eet/Eet.h), with the kinds of packing
- [README of the EFL](https://github.com/Enlightenment/efl/blob/7e1359b1aad956d247c29ffa25e7276cb2a51082/README.md)

## Samples

None recorded yet.

## Original software

The [Enlightenment Foundation Libraries](https://github.com/Enlightenment/efl).

## Related formats

- [Edje theme](../e/edje-theme.md)
- [TGV (EFL texture)](../e/efl-tgv.md), a kind of packed picture in an entry
- [JPEG](../j/jpeg.md), another kind

## Technical specification

**Archive, version 2.** All numbers have 4 bytes, high byte first.

| Offset | Contents |
|---|---|
| 0 | mark, 1EE70F42h |
| 4 | number of entries |
| 8 | number of strings in the dictionary |
| 12 | list of entries, 24 bytes each |
| then | list of strings, 20 bytes each |
| then | names, strings and data |

An entry has six numbers:

1. place of the data in the file
2. size of the data in the file
3. size of the data when unpacked
4. place of the name
5. length of the name with its closing 0
6. flags: bit 0 packed, bit 1 enciphered, bit 2 the entry is only another name. Bits 3–10 are the kind of packing

A string has five numbers: a hash from 0 to 255, its place, its length with the closing 0, the string before it and the string after it with the same hash. The last two are places in this list, and −1 means there is none.

The writer puts the names first, then the strings, then zeros up to a multiple of 8, then the data. Zeros after each entry fill it up to a multiple of 8, but not after the last one.

If an entry is only another name, its data is the name of the entry that is meant.

**Packing.** 0 is none, 10 and 11 are LZ4. Everything else is zlib. The writer has several numbers for zlib because the number is also the level.

**Signature.** It is optional and follows the last entry or string directly. It has three numbers, high byte first: 1EE74271h, the length of the signature and the length of the certificate. Then come the signature and the certificate.

**Archive, version 1.** The numbers have the same form: the mark 1EE7FF00h, the number of entries and the size of the list. Each entry has five numbers: place of the data, packed or not, size in the file, size when unpacked and length of the name. The name follows directly.

**Picture entries.** An entry with a picture has one of these forms. Here the numbers have the low byte first.

| First bytes | Contents |
|---|---|
| `ED FE 1D AC` | without loss, see below |
| `0D F0 EF BE` | two JPEG files: two numbers with their sizes, the picture in colour, and the opacity as a grey picture |
| `TGV1` | [TGV (EFL texture)](../e/efl-tgv.md) |
| `FF D8` | one JPEG file, without opacity |

The form without loss has a header of eight numbers: the mark AC1DFEEDh, width, height, 1 if the picture has opacity, the kind of packing and three zeros. The pixels follow as 4 bytes each: blue, green, red, opacity. They go row by row. With packing, all pixels are one packed block. The reader refuses pictures of more than 8192 pixels in width or height.

**Typed data.** The library can write structures of a C program. Such an entry is a tree of chunks:

| Size | Contents |
|---|---|
| 3 | `CHK` |
| 1 | type |
| 4 | size of all that follows, low byte first |
| | name of the field. With a dictionary this is the number of a string (4 bytes), otherwise text with a closing 0 |
| | the value, or further chunks |

| Type | Value |
|---|---|
| 1–4 | signed whole number of 1, 2, 4 or 8 bytes |
| 5, 6 | floating number, written as text. It is stored like type 11 |
| 7–10 | whole number without sign of 1, 2, 4 or 8 bytes |
| 11 | string: text with a closing 0, or with a dictionary the number of a string (4 bytes) |
| 12 | string that is never put in the dictionary |
| 13 | nothing |
| 14–16 | numbers with fixed point, written like type 6 |
| 17 | value with its own type |
| 100–107 | group: unknown, array, array of any length, list, hash, union, variant, nested structure |

A byte of 128 or more joins two types: the low four bits plus 100 are the group, the bits above them tell what is in it (1 string, 2 string outside the dictionary, 3 nothing, 4 value with its own type). An older form starts with `CHnK` and has no type.

## Open questions and notes

- Entries can be enciphered with a password. That is not described here.
- The header of version 2 has no size of the file. The reader checks each place against the real size.
- The source doesn't say at this place whether colours are multiplied with the opacity.
- Only the library itself was read. No second reader was found among the first search results.
- Still to find: whether colours in picture entries are multiplied with their opacity

## Sources

- [Source of the archive](https://github.com/Enlightenment/efl/blob/7e1359b1aad956d247c29ffa25e7276cb2a51082/src/lib/eet/eet_lib.c)
- [Source of the picture entries](https://github.com/Enlightenment/efl/blob/7e1359b1aad956d247c29ffa25e7276cb2a51082/src/lib/eet/eet_image.c)
- [Source of the typed data](https://github.com/Enlightenment/efl/blob/7e1359b1aad956d247c29ffa25e7276cb2a51082/src/lib/eet/eet_data.c)
- [Eet.h](https://github.com/Enlightenment/efl/blob/7e1359b1aad956d247c29ffa25e7276cb2a51082/src/lib/eet/Eet.h)
- [README of the EFL](https://github.com/Enlightenment/efl/blob/7e1359b1aad956d247c29ffa25e7276cb2a51082/README.md)
