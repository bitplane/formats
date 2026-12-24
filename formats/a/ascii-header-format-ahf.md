---
id: ascii-header-format-ahf
name: "ASCII Header Format (AHF)"
also_known_as: ["AHF"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["ahf"]
mime_types: []
platforms: []
developers: ["Richard Kirk, Canon Research"]
first_released: "<=1999"
date_basis: "sourced limit: the date of the oldest description"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# ASCII Header Format (AHF)

A plain way to store measured or computed pictures: a short head in readable text, then the bare values. Its author used it in his own work and wrote a plug-in for ImageJ to share it. The head can carry notes of any kind, so nothing about the picture has to be kept elsewhere.

## How to recognise it

The file starts with the text `AHF{`.

## Versions and variants

The plug-in's notes also plan pictures with 1, 2 and 4 bits. The reader doesn't take them.

## What opens it

| Program | What it does |
|---|---|
| ImageJ with the AHF plug-ins | reads and writes; public source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The plug-in's page](https://imagej.net/ij/plugins/ahf.html): the format in short, and the author.
- [Notes that come with it](https://imagej.net/ij/plugins/download/ahf/README.txt): all entries of the head, with defaults and plans.
- [The reader's source](https://imagej.net/ij/plugins/download/ahf/AHF_Reader.java): which kinds it takes.

## Samples

None recorded yet.

## Original software

- [The plug-ins](https://imagej.net/ij/plugins/ahf.html) and [ImageJ](https://imagej.net/ij/).

## Related formats

None known.

## Technical specification

**Head.** `AHF{`, then entries of the form `key{value}`, then `}`. The order of the entries is free, and spaces and line ends around a key don't matter. A value may have brackets inside if they come in pairs. The first byte after the last bracket is the first byte of the picture.

| Key | Meaning | If missing |
| --- | --- | --- |
| `pixels` | pixels in a line | required |
| `lines` | lines in a picture | required |
| `bits` | bits in a value | 8 |
| `format` | `unsigned`, `signed` or `float` | unsigned for 8 bits, signed for 16 and 32 |
| `values` | values in a pixel: 1 for grey, 3 for red, green and blue; more are allowed | 1 |
| `frames` | number of pictures | 1 |

Any other entry is allowed, for example a title or a date.

**Pixels.** The high byte comes first. The values of a pixel lie together, then the pixels of a line, then the lines. Nothing is packed.

**Several pictures.** Another `AHF{` straight after the data starts the next picture.

The reader looks for the end of the head only in the first 32,768 bytes. It takes 8 bits without sign, 16 bits with and without sign, 32 bits as whole numbers with sign or as floats, and colour with 8 bits.

## Open questions and notes

- `frames` is in the notes, but the reader takes only the first.

## Sources

- Date: the plug-in's page is from October 1999; the author had used the format for some years.
- [The plug-in's page](https://imagej.net/ij/plugins/ahf.html)
- [Notes that come with it](https://imagej.net/ij/plugins/download/ahf/README.txt)
- [The reader's source](https://imagej.net/ij/plugins/download/ahf/AHF_Reader.java)
