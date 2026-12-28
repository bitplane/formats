---
id: windows-pano
name: "Windows panorama (PANO)"
also_known_as: []
kinds: ["raster", "document, catalogue or container"]
extensions: ["pano"]
mime_types: []
platforms: ["Windows", "Windows Phone"]
developers: ["Microsoft"]
first_released: "2013"
date_basis: "sourced: [an article of November 2013](https://bdhurkett.wordpress.com/2013/11/06/windows-8-1-panorama-files/) describes it as new in Windows 8.1, and the name space inside the files has the year 2013"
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

# Windows panorama (PANO)

Panoramas made by the Camera app of Windows 8.1 and Windows 10, for looking around in the Photos app.

## How to recognise it

A zip archive in the form of the Open Packaging Conventions, so it begins with `PK`. It holds the folder `formats/cubemap` with `cubemap.json`. The file properties name `http://schemas.microsoft.com/panoramaDocument/2013/panorama-properties`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| 7-Zip and other zip programs | unpack the tiles, which are ordinary JPEG pictures |
| Photos app of Windows 8.1 and Windows 10, OneDrive | the original viewers |
| [PanoConverter](https://github.com/bdhurkett/PanoConverter/tree/49ba5c7d074f1bcfde708e3b9f126c93cec07fa4) (source open) | only writes: makes the files from the six faces of a cube |

## Documentation

- [Windows 8.1 Panorama Files](https://bdhurkett.wordpress.com/2013/11/06/windows-8-1-panorama-files/), by Benedict Hurkett, 2013: the contents of the archive
- [What are .pano files?](https://jamesfmackenzie.com/2016/10/29/what-are-pano-files), by James Mackenzie, 2016: the tiles and `cubemap.json`
- [Making .pano files the hard way](https://bdhurkett.wordpress.com/2015/02/12/making-pano-files-the-hard-way/), 2015

## Samples

None recorded yet.

## Original software

Part of Windows 8.1 and Windows 10. The website Photosynth also exported these files.

## Related formats

None known.

## Technical specification

The picture is stored as the six faces of a cube: `front`, `back`, `left`, `right`, `top` and `bottom`. Each face has numbered folders, one for each size: 9 is at most 512 x 512 pixels, 10 is 1024 x 1024, 11 is 2048 x 2048. Some files also have 8, with 256 x 256.

Inside such a folder are the tiles, `x_y.jpg`, counted from the top left. `cubemap.json` gives the size of a face (`face_size`) and of a tile (`tile_size`).

The files of the Camera app are zipped without compression.

## Open questions and notes

None recorded yet.

## Sources

- [Windows 8.1 Panorama Files](https://bdhurkett.wordpress.com/2013/11/06/windows-8-1-panorama-files/)
- [What are .pano files?](https://jamesfmackenzie.com/2016/10/29/what-are-pano-files)
- [Making .pano files the hard way](https://bdhurkett.wordpress.com/2015/02/12/making-pano-files-the-hard-way/)
