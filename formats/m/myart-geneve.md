---
id: myart-geneve
name: "MyArt picture (Geneve 9640)"
also_known_as: ["MY-Art"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Geneve 9640"]
developers: ["Myarc"]
first_released: "1987"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples"]
---

# MyArt picture (Geneve 9640)

The picture of MyArt (also written MY-Art), a painting program for the Geneve 9640, a computer that follows on from the TI-99/4A. Myarc, the maker of the computer, sold the program together with its mouse. It is 512 pixels wide in 16 colours, or 256 pixels wide in 256 colours, and packed in runs.

## How to recognise it

There is no fixed signature. Byte 1 tells the screen mode. MyArt itself writes `9E` or `FA` there.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| Graphics 6 | 512 pixels wide, 16 colours chosen from 512 | [Ninerpedia](https://ninerpedia.org/wiki/Graphic_file_formats) |
| Graphics 7 | 256 pixels wide, 256 fixed colours | as above |
| YAPP | the same layout, with exact rules for byte 1 | [YAPP picture (Geneve 9640)](../y/yapp-geneve.md) |

## What opens it

| Program | What it does |
|---|---|
| MyArt | reads and writes it |
| YAPP | can load it, says Ninerpedia |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Ninerpedia: graphic file formats](https://ninerpedia.org/wiki/Graphic_file_formats): byte 1, the colours and the runs
- [Micropendium, November 1987](https://archive.org/details/11-november-1987): describes the program, with 256 by 212 and 512 by 212 pixels and up to 256 colours

## Samples

None recorded yet.

## Original software

- MyArt: `myart.ark` in the [MDOS folder of the WHTech archive](http://ftp.whtech.com/Geneve/mdos/)
- YAPP: `yapp055.ark` in the same folder

None of them was opened for this page.

## Related formats

- [YAPP picture (Geneve 9640)](../y/yapp-geneve.md): a later program with the same layout
- [FRACTALS! picture (Geneve 9640)](../f/fractals-geneve.md): a relative with a second kind of run
- [TI Artist picture](../t/ti-artist.md): the picture files of the older computer

## Technical specification

Byte 0 is the background colour. Byte 1 is a version or mode byte. Programs read it in different ways: a loader by Barry Boone takes `FF` as graphics 6; the loader MYLOAD looks at the low bits, `1010` for graphics 6 and `1110` for graphics 7.

**Graphics 6.** From offset 2 come 16 colours of 2 bytes, high byte first: red in bits 12 to 14, blue in bits 8 to 10, green in bits 0 to 2. MyArt sometimes sets other bits, which mean nothing. The runs start at offset 34. A run is one word: 4 bits colour, 2 bits zero, 10 bits length, from 1 to 512.

**Graphics 7.** No colours are stored, and the runs start at offset 2. A run is a byte with the colour and a byte with the length; 0 means 256.

Lengths count pixels, and nothing is added to them. A run never goes over the end of a line.

## Open questions and notes

- One search of public code found no open reader.
- The source doesn't tell the height for MyArt itself. The computer shows 212 lines, or 424 when interlaced.

## Sources

- Date and maker: [Micropendium, November 1987](https://archive.org/details/11-november-1987): the mouse and version 1.0 of the program "are now in distribution"
- [Ninerpedia: graphic file formats](https://ninerpedia.org/wiki/Graphic_file_formats)
- [Wikipedia: Geneve 9640](https://en.wikipedia.org/wiki/Geneve_9640): the computer, which came out in 1987
