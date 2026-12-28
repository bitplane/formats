---
id: vlare-osf-vlr
name: "Vlare OSF and VLR sliced model"
also_known_as: ["Vlare Open File Format", ".osf", ".vlr"]
kinds: ["raster"]
extensions: ["osf", "vlr"]
mime_types: []
platforms: ["Windows"]
developers: ["Vlare"]
first_released: "<=2021"
date_basis: "sourced limit: the maker's repository of the format was started in December 2021"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Vlare OSF and VLR sliced model

Print files for resin 3D printers from the maker Vlare. OSF stands for "Open File Format". VLR is a later variant for the printer Peopoly Phenom Forge, with another coding of the pictures.

## How to recognise it

Both start with a 32-bit number, high byte first, which is the length of the header: 350001 (bytes 00 05 57 31) in known files. The 16-bit version follows, 4 in OSF and 6 in VLR.

## Versions and variants

| Ending | Version | Pictures |
|---|---|---|
| `osf` | 4 | runs with 7-bit grey |
| `vlr` | 6 | runs of black and white, single grey pixels with 8 bits |

## What opens it

| Program | What it does |
|---|---|
| [UVtools](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/README.md) (C#) | reads and writes both |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OSFFile.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/OSFFile.cs): the layout, with comments on the fields
- [VlrRleCodec.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/VlrRleCodec.cs): the picture coding of VLR
- [OSF](https://github.com/vlare3d/OSF/blob/c3abdbe28e8278528bd19ebe7109545618ce79e8/README.md): the maker's own description, with [source that writes the file](https://github.com/vlare3d/OSF/blob/c3abdbe28e8278528bd19ebe7109545618ce79e8/src/OsfEncoder.cpp)

## Samples

None recorded yet.

## Original software

- [VlareSlicer 2.3.1](https://github.com/mypeopoly/vlare/releases/tag/VlareSlicer_V2.3.1_win64), Peopoly, February 2025, Windows

## Related formats

- [Chitubox sliced model (CTB, CBDDLP)](../c/chitubox-ctb-cbddlp.md): the same kind of file for other printers

## Technical specification

Numbers are stored high byte first.

**Header.** Length of the header (32 bits), version (16 bits), one byte that is 2. Then four previews of 148 × 80, 300 × 140, 208 × 116 and 404 × 240 pixels. Each starts with its size in bytes (24 bits; 0 when it is missing) and has 16 bits per pixel (5 red, 6 green, 5 blue; low byte first, as UVtools reads them).

**Settings.** They come right after the previews:

- width and height in pixels, 16 bits each; size of a pixel in hundredths of a micrometre, 16 bits;
- mirroring (1 byte: bit 0 for x, bit 1 for y), bottom light power, light power, three switches of one byte;
- number of layers (32 bits), number of sets of settings (16 bits), number of the last layer (32 bits);
- layer height in hundredths of a micrometre (24 bits), number of bottom layers (1 byte);
- exposure, bottom exposure and further times in hundredths of a second, 24 bits each;
- heights of the lift and retract movements in thousandths of a millimetre, 24 bits each; speeds, 16 bits each; steps of acceleration, 1 byte each.

VLR has twelve more bytes of unknown meaning after them. The rest of the header is empty.

**Layers** start at the position given by the length of the header. Each has the bytes 0D 0A, the number of runs (32 bits) and the first row that has anything in it (16 bits). The pictures begin at the left end of that row and go on over the ends of the rows. The rest is dark.

**Runs in OSF.** A byte whose lowest bit is 0 is one pixel with this grey. When the lowest bit is 1, the byte without this bit is the grey of a run, and its length follows:

| First byte of the length | Bytes | Bits for the length |
|---|---|---|
| 0xxxxxxx | 1 | 7 |
| 10xxxxxx | 2 | 14 |
| 110xxxxx | 3 | 21 |
| 1110xxxx | 4 | 28 |

UVtools takes a 0D as the start of a run only if no 0A or 0B follows it, because 0D 0A starts the next layer.

**Runs in VLR.** The byte 00 with a 16-bit length is a black run. FF is a white run, with a length of one to three bytes in the form shown above. 01 and one more byte *N* make the pixel before it *N* pixels long in all; such a step isn't counted in the number of runs. Any other byte is one pixel with this grey. So the grey 1 can't be stored.

## Open questions and notes

- No second reader has been compared.
- After the grey of an OSF run is taken, UVtools sets the lowest bit again unless the grey is 0.

## Sources

- Date: [vlare3d/OSF](https://github.com/vlare3d/OSF), first commit of 16 December 2021
- [UVtools](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/README.md)
- [OSFFile.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/OSFFile.cs)
- [VlrRleCodec.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/VlrRleCodec.cs)
