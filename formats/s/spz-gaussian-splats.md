---
id: spz-gaussian-splats
name: "SPZ (compressed 3D Gaussian splats)"
also_known_as: [".spz", "NGSP"]
kinds: ["3D model or scene"]
extensions: ["spz"]
mime_types: []
platforms: ["Web browser", "Windows", "Linux", "macOS"]
developers: ["Niantic"]
first_released: "2024"
date_basis: "first commit of the public repository, 16 September 2024"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool; library"
status: researched
needs: ["samples"]
---

# SPZ (compressed 3D Gaussian splats)

An open format by Niantic for clouds of Gaussian splats. By its own description a file is about ten times smaller than the same scene as PLY. Each property is rounded to a few bits, and all values of one property are stored together, so that a general compressor does well on them.

## How to recognise it

Version 4 begins with the four letters `NGSP`. Versions 1 to 3 are gzip files (first bytes 1F 8B); the unpacked data begin with the same four letters.

## Versions and variants

| Version | Difference |
|---|---|
| 1 | positions as 16-bit floats; the source calls it never released |
| 2 | positions as 24-bit numbers; rotation in three bytes |
| 3 | rotation in four bytes |
| 4 | a plain header, and each property packed by itself with Zstandard |

## What opens it

| Program | What it does |
|---|---|
| [spz](https://github.com/nianticlabs/spz/blob/467602e5fb483717f1b83a7cc3b63a11d1f1b6ab/README.md) (C++, with Python and TypeScript bindings) | Niantic's library; reads all versions, converts from and to PLY |
| [SplatTransform](https://github.com/playcanvas/splat-transform/blob/f880c5c18bb10cc8dadbf2947d62ba9c40a3a6d9/src/lib/readers/read-spz.ts) (TypeScript, partly written with the help of AI) | reads versions 2 to 4 |
| [PlayCanvas engine](https://developer.playcanvas.com/user-manual/gaussian-splatting/formats/spz/) (JavaScript) | shows versions 3 and 4, with a script that ships with it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [README](https://github.com/nianticlabs/spz/blob/467602e5fb483717f1b83a7cc3b63a11d1f1b6ab/README.md): description of version 4
- [Extensions](https://github.com/nianticlabs/spz/blob/467602e5fb483717f1b83a7cc3b63a11d1f1b6ab/extensions/README.md)
- [load-spz.cc](https://github.com/nianticlabs/spz/blob/467602e5fb483717f1b83a7cc3b63a11d1f1b6ab/src/cc/load-spz.cc): all versions

## Samples

None recorded yet.

## Original software

The [library](https://github.com/nianticlabs/spz/blob/467602e5fb483717f1b83a7cc3b63a11d1f1b6ab/README.md) and its web page for conversion.

## Related formats

- [3D Gaussian splats (SPLAT)](../g/gaussian-splat-splat.md), [3D Gaussian splats (KSPLAT)](../k/ksplat-gaussian-splats.md), [SOG (Spatially Ordered Gaussians)](../s/sog-gaussian-splats.md), [PlayCanvas compressed PLY (3D Gaussian splats)](../p/playcanvas-compressed-ply.md): other forms of the same data.
- [Lixel CyberColor (LCC, LCC2)](../l/lcc-xgrids-gaussian-splats.md): scenes in version 2 of that format may be made of SPZ files.

## Technical specification

All numbers are stored low byte first.

**Header of versions 1 to 3**, after unpacking with gzip:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `NGSP` |
| 4 | 4 | version |
| 8 | 4 | number of splats |
| 12 | 1 | degree of the harmonics, 0 to 4 |
| 13 | 1 | number of bits after the point in a position |
| 14 | 1 | bit 0: trained with smoothing against jagged edges; bit 1: extension records are present |
| 15 | 1 | reserved |

The properties follow without gaps, each for all splats: positions, opacities, colours, sizes, rotations, harmonics. Extension records come last.

**Header of version 4**, not packed: the same as far as offset 14. The byte at 15 is the number of streams, at 16 stands the 32-bit offset of the stream table, and 12 reserved bytes make 32 in all. Extension records may stand between the header and the table. The table has two 64-bit numbers for each stream: packed size and unpacked size. The packed streams follow it, in the same order of properties; empty ones are left out.

**Values of one splat:**

| Property | Bytes | Meaning |
|---|---|---|
| position | 9, in version 1: 6 | x, y, z as signed 24-bit numbers, divided by 2 to the power of the header's bits; in version 1 as 16-bit floats |
| opacity | 1 | divided by 255 |
| colour | 3 | first harmonic of red, green, blue: `(byte / 255 - 0.5) / 0.15` |
| size | 3 | natural logarithm: `byte / 16 - 10` |
| rotation, versions 1 and 2 | 3 | x, y, z as `byte / 127.5 - 1`; the real part follows from the length 1 and is not negative |
| rotation, versions 3 and 4 | 4 | see below |
| harmonics | 0, 9, 24, 45 or 72 | `(byte - 128) / 128` |

- **Rotation in four bytes:** a 32-bit number. The top two bits tell which of the parts x, y, z, w is the largest; it is left out. The other three follow in that order from high to low, each with a sign bit and nine bits of size. The size is divided by 511 and multiplied by the square root of one half. The left-out part follows from the length 1 and is not negative.
- **Harmonics:** red, green and blue of the first one, then of the next, and so on.
- **Axes:** x to the right, y up, z back. An extension can name another system.

**Extension records:** a 32-bit type, a 32-bit length, the data. The upper half of the type stands for the maker (`ADBE` hexadecimal for Adobe, `4E53` for Niantic). Defined so far are limits for the camera, the system of axes and the place on the earth. In version 4 a record can also point to data at the end of the last stream, in skippable Zstandard frames with the mark `184D2A53`.

## Open questions and notes

- The library writes 12 bits after the point by default, and by default rounds harmonics to 5 bits (first degree) and 4 bits (the others). A reader doesn't need to know this.
- The first harmonic is scaled with 0.15, not with the usual 0.282; SplatTransform's reader confirms this.
- SplatTransform keeps the numbers as they are and doesn't turn the axes.

## Sources

- [README](https://github.com/nianticlabs/spz/blob/467602e5fb483717f1b83a7cc3b63a11d1f1b6ab/README.md)
- [Extensions](https://github.com/nianticlabs/spz/blob/467602e5fb483717f1b83a7cc3b63a11d1f1b6ab/extensions/README.md)
- [load-spz.cc](https://github.com/nianticlabs/spz/blob/467602e5fb483717f1b83a7cc3b63a11d1f1b6ab/src/cc/load-spz.cc)
- [read-spz.ts](https://github.com/playcanvas/splat-transform/blob/f880c5c18bb10cc8dadbf2947d62ba9c40a3a6d9/src/lib/readers/read-spz.ts)
- [SPZ in the PlayCanvas manual](https://developer.playcanvas.com/user-manual/gaussian-splatting/formats/spz/)
