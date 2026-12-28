---
id: panono-upf
name: "Panono panorama (UPF)"
also_known_as: ["Panono Unstitched Panorama Format"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["upf"]
mime_types: []
platforms: ["Panono camera"]
developers: ["Panono"]
first_released: "<=2016"
date_basis: "sourced limit: the converter for Linux at the Internet Archive is dated March 2016"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "specification"]
---

# Panono panorama (UPF)

The pictures of the Panono, a camera with 36 lenses that takes everything around it at once. A file holds the 36 single pictures as they left the cameras. A program has to join them into one panorama.

## How to recognise it

The file is a ZIP archive with `manifest.json` inside. The extension is `.upf`.

## Versions and variants

The camera gives out two files for each panorama: a preview of about 1 MB and the full one of about 30 MB.

## What opens it

| Program | What it does |
|---|---|
| [panono-controller](https://github.com/mosbuma/panono-controller/blob/b2367c9d70e3efb46f80ce3bd2d7a40b9ff50f8b/README.md) | web program; fetches the files from the camera, shows them and joins the pictures |
| Panono UPF Converter 1.1.0 (closed) | the maker's converter |

## Documentation

- [panono-controller: README](https://github.com/mosbuma/panono-controller/blob/b2367c9d70e3efb46f80ce3bd2d7a40b9ff50f8b/README.md) and [camera interface](https://github.com/mosbuma/panono-controller/blob/b2367c9d70e3efb46f80ce3bd2d7a40b9ff50f8b/docs/PANONO-API.md): the contents and how the camera hands them out
- [panono-controller: colours of the converter](https://github.com/mosbuma/panono-controller/blob/b2367c9d70e3efb46f80ce3bd2d7a40b9ff50f8b/docs/reference/CONVERTER.md): how the maker's converter makes colour pictures

## Samples

None recorded yet.

## Original software

- [Panono UPF Converter 1.1.0 for Windows](https://archive.org/details/panono-upf-converter-1.1.0-windows)
- [Panono UPF Converter 1.1.0 for Linux](https://archive.org/details/panono-upf-converter-1.1.0-linux) (2016)

None of them was opened for this page.

## Related formats

None known.

## Technical specification

From panono-controller, whose author studied the maker's converter. The archive holds:

- `manifest.json`: facts on the cameras, such as size, white balance and black level
- the JPEG pictures of the 36 cameras
- `vignetting_coeffs.txt`, not always there: numbers to even out the dark corners
- records of the motion sensor

In the full file the pictures are raw. The values under each colour of the sensor's filter are saved as a grey JPEG of their own, and a program must put them together again.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Panono UPF Converter 1.1.0 for Linux](https://archive.org/details/panono-upf-converter-1.1.0-linux)
- [panono-controller: README](https://github.com/mosbuma/panono-controller/blob/b2367c9d70e3efb46f80ce3bd2d7a40b9ff50f8b/README.md)
- [camera interface](https://github.com/mosbuma/panono-controller/blob/b2367c9d70e3efb46f80ce3bd2d7a40b9ff50f8b/docs/PANONO-API.md)
- [panono-controller: colours of the converter](https://github.com/mosbuma/panono-controller/blob/b2367c9d70e3efb46f80ce3bd2d7a40b9ff50f8b/docs/reference/CONVERTER.md)
