---
id: insta360-insp
name: "Insta360 INSP photo"
also_known_as: ["Insta360 Panoramic image bitmap"]
kinds: ["raster image"]
extensions: ["insp"]
mime_types: []
platforms: ["Insta360 cameras"]
developers: ["Insta360"]
first_released: "unknown"
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "second reader"]
---

# Insta360 INSP photo

Photo of the 360-degree cameras of Insta360. It is a JPEG file with extra data of the camera behind the end of the picture. The picture is not a finished panorama: it shows two round fisheye views, one from each lens, side by side.

## How to recognise it

- The file starts as a JPEG with an Exif block.
- The last 32 bytes of the file are the text `8db42d694ccc418790edff439fe026bf`. The camera's videos (`.insv`, `.mp4`) end the same way.
- Usual names look like `IMG_20240416_213000_00_001.insp`.

## Versions and variants

- With "in-camera stitching" switched on, the camera writes a finished `.jpg` instead.
- `.insv` is the video format of the same cameras. It has the same extra data behind an MP4 file.

## What opens it

| Program | What it does |
|---|---|
| [ExifTool](https://exiftool.org/) | shows the data of the camera, and the readings of its sensors with the option `-ee` |
| Insta360 Studio | the maker's program; joins the two views and exports a JPG |
| Any JPEG viewer | the picture is a normal JPEG, but shows the two round views |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Insta360 manual: File Formats](https://onlinemanual.insta360.com/x3/en-us/operating-tutorials/storage/fileformat), which files the X series cameras write
- [QuickTimeStream.pl](https://github.com/exiftool/exiftool/blob/e326221318b6a720bc2009e9594a32975968f3da/lib/Image/ExifTool/QuickTimeStream.pl), ExifTool's reader of the extra data (`ProcessInsta360`)
- [mod.rs](https://github.com/AdrianEddy/telemetry-parser/blob/b39b32a582d39a84e00c76a47db400c11bd378cb/src/insta360/mod.rs), [record.rs](https://github.com/AdrianEddy/telemetry-parser/blob/b39b32a582d39a84e00c76a47db400c11bd378cb/src/insta360/record.rs) and [extra_info.rs](https://github.com/AdrianEddy/telemetry-parser/blob/b39b32a582d39a84e00c76a47db400c11bd378cb/src/insta360/extra_info.rs) of telemetry-parser, a second reader. It opens the videos, not the photos
- [TeliportMe: How to Convert INSP to Equirectangular](https://teliportme.com/convert-insp-to-equirectangular), what the picture shows

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [JPEG](../j/jpeg.md): the picture itself

## Technical specification

The JPEG picture comes first. The extra data (the trailer) follows it up to the end of the file. Numbers have the low byte first.

**End of the file, 72 bytes:**

| Size | Content |
|---|---|
| 32 | unused or not known |
| 4 | size of the trailer, with these 72 bytes |
| 4 | version |
| 32 | the text `8db42d694ccc418790edff439fe026bf` |

**Records** stand before that. Each has its data first and then 6 bytes that describe it, so they are read from the back to the front:

| Size | Content |
|---|---|
| | data |
| 1 | how the data is written: 0 binary, 1 Protocol Buffers, 2 JSON |
| 1 | kind of record |
| 4 | size of the data |

| Kind | Content |
|---|---|
| 0 | table of all records |
| 1 | data of the camera |
| 2 | small preview picture |
| 3 | readings of the motion sensors |
| 4 | exposure times |
| 6 | times of the frames |
| 7 | GPS positions |

telemetry-parser names about twenty more kinds.

**Table (kind 0).** If the last record is of this kind, it lists all others. Each entry has 10 bytes: kind (1), how the data is written (1), size (4) and place counted from the start of the trailer (4). The first two bytes are the other way round than in the records. An entry with kind 0 is empty. One camera, the Antigravity A1, writes only this table and no 6 bytes behind its records.

**Data of the camera (kind 1)** is a Protocol Buffers message. Some of its fields:

| Field | Content |
|---|---|
| 1 | serial number |
| 2 | name of the camera |
| 3 | version of its firmware |
| 5 | text with the calibration of the lenses ("offset") |
| 7 | time of creation |
| 9 | size of the file |
| 19 | width and height |

**Preview (kind 2).** Mostly a JPEG file. In `.insp` files the same preview also stands in the JPEG's APP2 block. ExifTool knows a second type, a grey picture: `01 00 00 00`, size of the record, a byte of 1, width at offset 16, height at 20, and pixels of 1 byte from offset 40. It has seen two more types that it cannot read.

## Open questions and notes

- The two readers agree on the end of the file and on the records. Only ExifTool names `.insp` files; the other was made for videos.
- What the 32 bytes before the size mean is not known.

## Sources

- Date: no source
- [Insta360 manual: File Formats](https://onlinemanual.insta360.com/x3/en-us/operating-tutorials/storage/fileformat)
- [QuickTimeStream.pl](https://github.com/exiftool/exiftool/blob/e326221318b6a720bc2009e9594a32975968f3da/lib/Image/ExifTool/QuickTimeStream.pl)
- [mod.rs](https://github.com/AdrianEddy/telemetry-parser/blob/b39b32a582d39a84e00c76a47db400c11bd378cb/src/insta360/mod.rs)
- [record.rs](https://github.com/AdrianEddy/telemetry-parser/blob/b39b32a582d39a84e00c76a47db400c11bd378cb/src/insta360/record.rs)
- [extra_info.rs](https://github.com/AdrianEddy/telemetry-parser/blob/b39b32a582d39a84e00c76a47db400c11bd378cb/src/insta360/extra_info.rs)
- [TeliportMe: How to Convert INSP to Equirectangular](https://teliportme.com/convert-insp-to-equirectangular)
- First bytes: [TrID's list of file types](https://mark0.net/soft-trid-deflist-i.html)
