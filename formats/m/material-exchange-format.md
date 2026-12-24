---
id: material-exchange-format
name: "Material eXchange Format (MXF)"
also_known_as: ["MXF", "SMPTE 377"]
kinds: ["video"]
extensions: ["mxf"]
mime_types: ["application/mxf"]
platforms: ["any"]
developers: ["SMPTE"]
first_released: ""
date_basis: "no source"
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

# Material eXchange Format (MXF)

The container of professional video: cameras, TV stations and digital cinema use it. It holds pictures, sound and very detailed facts about them. A family of SMPTE standards describes it, above all ST 377-1.

## How to recognise it

The bytes `06 0E 2B 34 02 05 01 01 0D 01 02 01 01 02` at the start. A run-in of up to 65,535 bytes may stand in front.

## Versions and variants

- Operational patterns: OP1a (one film with everything) and OP Atom (one track for each file) are the usual ones
- Sony's cameras for raw pictures have parts of their own

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays, converts and writes it |
| [bmx](https://github.com/bbc/bmx) | library and programs by the BBC |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`mxfdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/mxfdec.c) and [`mxfenc.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/mxfenc.c): reader and writer
- PNGCrushCS, [notes on Sony's raw pictures](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Mxf/sony-raw.md): description

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers have the high byte first. The file is a row of parts: name (16 bytes, always starting with `06 0E 2B 34`), size, data. The size is one byte below 128, or 0x80 + n followed by n bytes (BER). Unknown names are skipped.

```
partition (head)
  primer                 short names for the facts
  sets of facts          what the film is made of
  index (can be missing)
partitions (body)        pictures and sound
partition (end)
random index             places of all partitions
```

**Partition:** version (2, 2), size of the raster for the parts (4), place of this partition (8), place of the one before (8), place of the last one (8), size of the facts (8), size of the index (8), number of the index (4), place in the pictures and sound (8), their number (4), operational pattern (16), list of the kinds of tracks (number (4), size 16 (4), names).

**Primer:** number (4), size 18 (4), then pairs: short name (2) and full name (16).

**Set of facts:** its name tells the kind. The data is a row of short name (2), size (2), value. Sets point to each other with numbers of 16 bytes. From the Preface they lead over ContentStorage to the packages, their tracks, sequences and clips, and to a **descriptor** for each track with the packing, width, height, shape, pictures in a second and the layout of the fields.

**Pictures and sound:** the name is `06 0E 2B 34 01 02 01 xx 0D 01 03 01` and 4 bytes: kind (0x15 pictures, 0x16 sound, 0x17 data, 0x05, 0x06, 0x07 the same in packages for old tape formats), number of tracks of this kind, form, number of the track. These 4 bytes are also in the track. The data is one picture or, in clip form, all of them.

**Index:** pictures in a second (4, 4), start (8), length (8), size of a picture if all are the same (4), numbers of the index and of the data (4, 4), and lists: tracks inside of a picture, and for each picture its place and whether it is a key picture.

**Random index:** pairs: number of the pictures and sound (4), place of the partition (8). At the end stands its own size (4).

## Open questions and notes

- The main standard is SMPTE ST 377-1, by [SMPTE](https://www.smpte.org/standards), whose site doesn't let programs in. It wasn't opened for this page: the facts come from the sources below.

## Sources

- Date: no source
- [`mxfdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/mxfdec.c)
- [`mxfenc.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/mxfenc.c)
- [notes on Sony's raw pictures](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Mxf/sony-raw.md)
