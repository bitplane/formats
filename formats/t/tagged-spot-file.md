---
id: tagged-spot-file
name: "Tagged Spot File"
also_known_as: ["TSF"]
kinds: ["scientific or geospatial"]
extensions: ["tsf"]
mime_types: []
platforms: []
developers: ["Nico Stuurman", "Steve Wolter"]
first_released: "<=2013"
date_basis: "sourced limit: the date of the oldest description; 2013-04-03"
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

# Tagged Spot File

A format for super-resolution microscopy. There a picture is put together from many thousand single points of light, each found in one of many camera pictures. The file is the list of these points with their place, brightness and size, and not a picture of pixels.

## How to recognise it

The binary form starts with four zero bytes, followed by an 8-byte offset. The text form starts with a line of `key: value` pairs separated by tabs.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| Binary | Messages of Google's Protocol Buffers | [Micro-Manager](https://micro-manager.org/Tagged_Spot_File_%28tsf%29_format) |
| Text | A table separated by tabs | [Micro-Manager](https://micro-manager.org/Tagged_Spot_File_%28tsf%29_format) |
| January 2017 | More fields, among them the kind of dye and units for the angle | [TSFProto](https://github.com/nicost/TSFProto/blob/64f919c1f0dfb0210863da5355c255f02d92f23e/src/TSFProto.proto) |

## What opens it

| Program | What it does |
|---|---|
| [Micro-Manager](https://github.com/micro-manager/micro-manager) | its localization plug-in loads and saves both forms |
| [TSFProto](https://github.com/nicost/TSFProto/tree/64f919c1f0dfb0210863da5355c255f02d92f23e) | the description for other programs, with a reader for Matlab |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Tagged Spot File (tsf) format](https://micro-manager.org/Tagged_Spot_File_%28tsf%29_format): description by its authors, with an example reader in Java.
- [TSFProto.proto](https://github.com/nicost/TSFProto/blob/64f919c1f0dfb0210863da5355c255f02d92f23e/src/TSFProto.proto): the list of fields as Protocol Buffers use it.

## Samples

None recorded yet.

## Original software

- [Micro-Manager](https://micro-manager.org/), free and with source.

## Related formats

None known.

## Technical specification

**Binary form, first 12 bytes, high byte first:**

| Offset | Size | Content |
| --- | --- | --- |
| 0 | 4 | 0 |
| 4 | 8 | Start of the `SpotList` message, counted from byte 12 |

From byte 12 on follow the `Spot` messages, one for each point, and after them one `SpotList`. In front of each message stands its length as a variable-length number: 7 bits per byte, lowest first, with the highest bit set when more bytes follow. A writer puts the offset in when all points are written.

**SpotList**, field number and content: 1 number of the program, 2 name, 3 path of the data, 4 ID, 5 and 6 width and height of the camera picture in pixels, 7 size of a pixel in nm, 8 number of points, 17 size of the box used for the search, 18 channels, 19 pictures, 20 slices, 21 positions, 22 unit of place (0 nm, 1 µm, 2 pixels), 23 unit of brightness (0 counts, 1 photons), 24 way of fitting (0 round, 1 two axes, 2 two axes and an angle), 26 kinds of dye, 27 unit of the angle (0 degrees, 1 radians), 28 and 30 camera constants per channel, 29 area used.

**Spot**, needed fields: 1 molecule, 2 channel, 3 picture, 7 x, 8 y, 10 brightness. The others: 4 slice, 5 position, 9 z, 11 background, 12 width, 13 ratio of the two widths, 14 angle, 17 and 18 units for this point, 19 kind of dye, 20 cluster, 101 to 103 place before a correction, 104 to 106 precision, 107 and 108 the pixel around which the search was made.

**Text form.** The first line holds the values of the `SpotList` as `key: value`, separated by tabs. The second line holds the names of the columns, which are the names of the `Spot` fields. Each further line is one point.

## Open questions and notes

None recorded yet.

## Sources

- [Tagged Spot File (tsf) format](https://micro-manager.org/Tagged_Spot_File_%28tsf%29_format)
- [TSFProto.proto](https://github.com/nicost/TSFProto/blob/64f919c1f0dfb0210863da5355c255f02d92f23e/src/TSFProto.proto)
