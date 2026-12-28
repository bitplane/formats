---
id: realspace-image-worlds
name: "RealSpace Image Worlds panorama (IVR)"
also_known_as: ["RealSpace VRML"]
kinds: ["3D model or scene"]
extensions: ["ivr"]
mime_types: ["i-world/i-vrml"]
platforms: ["Windows"]
developers: ["Live Picture"]
first_released: "<=1997"
date_basis: "sourced limit: first dated copy of the maker's description, October 1997"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date"]
---

# RealSpace Image Worlds panorama (IVR)

A text file that shows a panorama, a picture that the viewer can turn round in. It is VRML 2.0 with extra parts by Live Picture. The pictures are in files of their own, such as JPEG.

## How to recognise it

A text file with the ending `.ivr`. The maker's own example starts with `#VRML V2.0 utf8`, as every VRML 2.0 file does; the word `Vista` further on tells the two apart. The smallest files seen, 73 or 74 bytes on an Italian CD of 1999, hold that first line and one `Vista` with `type "SPHERE"` and the name of a JPEG file.

## Versions and variants

- **Version 1.0** of the Image Worlds specification: a `Vista` holds one picture
- **For VRML 2.0** (RealSpace Viewer 2.0): a `Vista` is described with any kind of VRML texture, which viewer 2.0 did not yet support in full, and there are four more new parts: `ScreenElement`, `SlideShowTexture`, `TextTexture` and `IMobSensor`

## What opens it

| Program | What it does |
|---|---|
| RealSpace Viewer by Live Picture | the maker's own viewer |
| PhotoVista by Live Picture, later MGI and iSeeMedia | joins photographs to a panorama; lists IVR among its files |

## Documentation

- [RealSpace Image Worlds nodes](http://web.archive.org/web/19971013033850/http://www.livepicture.com:80/help/developer/nodes/spec_newnodes.htm), by the maker
- [Vista](http://web.archive.org/web/19971013035534/http://www.livepicture.com:80/help/developer/nodes/spec_vista.htm), by the maker: the part that holds the panorama
- [MIME type](http://web.archive.org/web/19971013033842/http://www.livepicture.com:80/help/developer/mime/spec_mime.htm), by the maker
- [Live Picture PhotoVista](https://archive.org/details/live-picture-photovista): holds the manuals `PVBook.pdf` and `ObjectModeler.pdf`

## Samples

- [linkpano.ivr](http://web.archive.org/web/19980530105134id_/http://www.livepicture.com:80/help/developer/examples/linkpano/linkpano.ivr), by the maker: several panoramas linked together

## Original software

- [MGI PhotoVista 2.0](https://archive.org/details/MGIPhotoVista2.02001) (2001), the CD
- [MGI PhotoVista 2](https://archive.org/details/MGISoftware_PhotoVista_v2_Win95_2000_Eng) (2000), the CD
- [Photovista Panorama](https://archive.org/details/tucows_286490_Photovista_Panorama) by iSeeMedia (2003), from Tucows

## Related formats

- [VRML](../v/vrml.md): the format that this one extends
- [FlashPix](../f/flashpix.md): another format that Live Picture worked with
- [RealMedia and RealVideo](../r/realmedia.md): another format with the ending `.ivr`

## Technical specification

The maker's own description is linked above.

## Open questions and notes

- The first date of the format was not found. Version 1.0 is older than the pages of October 1997.

## Sources

- [Five small files on a CD of 1999](https://github.com/vs-sr-dev/pc-883d-doc/blob/3716c874ac221ee5640b9c223d721fb00159e444/docs/14-four-kinds-of-3d.md)
- [RealSpace Image Worlds nodes](http://web.archive.org/web/19971013033850/http://www.livepicture.com:80/help/developer/nodes/spec_newnodes.htm)
- [Vista](http://web.archive.org/web/19971013035534/http://www.livepicture.com:80/help/developer/nodes/spec_vista.htm)
- [MIME type](http://web.archive.org/web/19971013033842/http://www.livepicture.com:80/help/developer/mime/spec_mime.htm)
- [Live Picture PhotoVista](https://archive.org/details/live-picture-photovista)
