---
id: las-lidar
name: "LAS and LAZ point cloud"
also_known_as: ["LASer", "LAZ", "LASzip", "ASPRS LAS"]
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["las", "laz", "wdp"]
mime_types: []
platforms: []
developers: ["American Society for Photogrammetry and Remote Sensing (ASPRS)"]
first_released: "2003"
date_basis: "sourced: Wikipedia gives May 9, 2003 for the first release"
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

# LAS and LAZ point cloud

The usual exchange format for points measured with a laser scanner, mostly from the air. Each point has a place, a strength of the echo and a class such as ground, plant or building, and can have a time and a colour. LAZ is the same file with compressed points.

## How to recognise it

The file starts with the four letters `LASF`. In a LAZ file bit 7 of the byte for the point format, at offset 104, is set.

## Versions and variants

| Version | Point formats |
|---|---|
| 1.1 | 0 and 1 |
| 1.2 | 0 to 3 |
| 1.3 | 0 to 5 |
| 1.4 | 0 to 10 |
| 1.5 | 6 to 10 |

- **LAZ** compresses the points with LASzip, by Martin Isenburg.
- **COPC** (Cloud Optimized Point Cloud) is a LAZ file whose blocks follow a tree of boxes, so that a program can fetch only a part.
- **`.wdp`** files hold the recorded waves when they are not inside the LAS file.

## What opens it

| Program | What it does |
|---|---|
| laspy | reads and writes; needs a helper library for LAZ |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ASPRS: [source of the specification](https://github.com/ASPRSorg/LAS/tree/997fc22457171669f2805831221048a4a738d828/source), version 1.5; older versions are tagged there
- laspy: [point formats](https://github.com/laspy/laspy/blob/b4e14088d24e7e23f72fd9d33d61f63a9668cb74/laspy/point/dims.py), [header](https://github.com/laspy/laspy/blob/b4e14088d24e7e23f72fd9d33d61f63a9668cb74/laspy/header.py), [marks of a LAZ file](https://github.com/laspy/laspy/blob/b4e14088d24e7e23f72fd9d33d61f63a9668cb74/laspy/_compression/format.py) (free, open source)
- Paul Bourke: [LAS and LAZ](https://paulbourke.net/dataformats/laz/)

## Samples

None recorded yet.

## Original software

- [LAStools](https://rapidlasso.de/downloads/): the maker's page with the programs for Windows and Linux, and with a viewer

LASzip, the part that packs LAZ files, is [open source on GitHub](https://github.com/LASzip/LASzip). None of them was run for this page.

## Related formats

- [Point Cloud Data (PCD)](../p/point-cloud-data-pcd.md): the point clouds of PCL
- [DTED](../d/dted.md): heights on a grid
- [TerraScan binary](../t/terrascan-binary.md): another format for laser-scanned points
- [RIEGL laser scan database](../r/riegl-rdb.md): the point clouds of one maker of scanners

## Technical specification

Whole numbers and floats have the low byte first.

**Header**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `LASF` |
| 4 | 2 | number of the source file |
| 6 | 2 | flags. Bit 0: kind of time. Bit 1: waves inside the file. Bit 2: waves in a `.wdp` file. Bit 3: some echo numbers are made up. Bit 4: coordinate system given as text (WKT). |
| 8 | 16 | project number (GUID) |
| 24 | 1 | version, first part |
| 25 | 1 | version, second part |
| 26 | 32 | system that made the data |
| 58 | 32 | program that wrote the file |
| 90 | 2 | day of the year |
| 92 | 2 | year |
| 94 | 2 | size of this header |
| 96 | 4 | start of the points |
| 100 | 4 | number of extra records after the header |
| 104 | 1 | point format |
| 105 | 2 | size of one point |
| 107 | 4 | number of points, old field |
| 111 | 20 | number of points of each of 5 echoes, old field |
| 131 | 24 | scale for x, y, z (64-bit floats) |
| 155 | 24 | offset for x, y, z (64-bit floats) |
| 179 | 48 | largest x, smallest x, largest y, smallest y, largest z, smallest z |

From version 1.3 a 64-bit start of the wave data follows at 227. Version 1.4 adds the start (64 bits) and number (32 bits) of further records behind the points, the number of points with 64 bits, and 15 counts for the echoes. Its header is 375 bytes long. Version 1.5 adds the largest and smallest time and a time offset, and has 393 bytes.

**Extra records** stand between header and points. Each has 54 bytes of its own header: 2 reserved, a user name of 16 letters, a number, the length of the data, and a description of 32 letters. Records behind the points have 60 bytes, with a 64-bit length. The coordinate system is stored this way.

**Points.** x, y and z are 32-bit whole numbers with a sign. The real coordinate is this number times the scale plus the offset. Then comes the strength of the echo, 16 bits.

| Part | Formats 0 to 5 (20 bytes) | Formats 6 to 10 (30 bytes) |
|---|---|---|
| Echo | 1 byte: number of the echo in bits 0 to 2, how many echoes in 3 to 5, direction of the mirror in 6, edge of the scan line in 7 | 1 byte: number of the echo in the low 4 bits, how many in the high 4 |
| Flags | in the byte of the class: bit 5 synthetic, 6 key point, 7 withheld | 1 byte: bits 0 to 3 synthetic, key point, withheld, overlap; 4 and 5 channel; 6 direction; 7 edge |
| Class | bits 0 to 4 of the next byte | 1 byte |
| Angle and user byte | angle in degrees, 1 byte with sign; then the user byte | user byte first; then the angle, 16 bits with sign, in steps of 0.006 degrees |
| Source | 2 bytes | 2 bytes |
| Time | not in 0 and 2 | 64-bit float |

| Format | Size | Added after the base |
|---|---|---|
| 0 | 20 | nothing |
| 1 | 28 | time |
| 2 | 26 | red, green, blue with 16 bits each |
| 3 | 34 | time, colour |
| 4 | 57 | time, wave |
| 5 | 63 | time, colour, wave |
| 6 | 30 | nothing |
| 7 | 36 | colour |
| 8 | 38 | colour and near infrared |
| 9 | 59 | wave |
| 10 | 67 | colour, near infrared, wave |

The wave part has 29 bytes: which description applies (1), start (8) and size (4) of the recording, place of the echo in it (float), and a direction (three floats).

A point can be longer than its format needs. The extra bytes belong to the program that wrote them, and an extra record can describe them.

Some classes: 2 ground, 3 to 5 low to high plants, 6 building, 7 low noise, 9 water, 10 rail, 11 road, 17 bridge, 18 high noise. Numbers from 64 are free for users.

## Open questions and notes

- Colours should fill the whole 16 bits. The specification asks for this because some writers put 8-bit values there.
- How LASzip packs the points isn't described here.

## Sources

- [LAS file format](https://en.wikipedia.org/wiki/LAS_file_format), Wikipedia, for the first date, LAZ and COPC
- [source of the specification](https://github.com/ASPRSorg/LAS/tree/997fc22457171669f2805831221048a4a738d828/source)
- [point formats](https://github.com/laspy/laspy/blob/b4e14088d24e7e23f72fd9d33d61f63a9668cb74/laspy/point/dims.py)
- [header](https://github.com/laspy/laspy/blob/b4e14088d24e7e23f72fd9d33d61f63a9668cb74/laspy/header.py)
- [marks of a LAZ file](https://github.com/laspy/laspy/blob/b4e14088d24e7e23f72fd9d33d61f63a9668cb74/laspy/_compression/format.py)
- [LAS and LAZ](https://paulbourke.net/dataformats/laz/)
