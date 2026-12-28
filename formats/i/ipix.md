---
id: ipix
name: "IPIX spherical panorama"
also_known_as: ["IPX"]
kinds: ["raster"]
extensions: ["ipx", "ips"]
mime_types: ["application/x-ipix", "application/x-ipscript"]
platforms: ["Windows"]
developers: ["Internet Pictures Corporation (IPIX)"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification"]
---

# IPIX spherical panorama

A round picture that shows everything around the camera, 360 by 180 degrees. It was made by joining photographs taken with a fisheye lens. The viewer can turn in all directions and zoom. For a time such pictures were common on the pages of hotels and house sellers. To save one, the user had to pay with a "key".

## How to recognise it

The files start with the two letters `sb`, by TrID, which looked at 26 of them. The extension is `.ipx`. The MIME type is `application/x-ipix`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [IPIX Interactive Studio](https://archive.org/details/interactive-studio-full-win-1-1) | the maker's program. It can also save as JPEG and QuickTime VR |

## Documentation

- [Wikipedia: IPIX](https://en.wikipedia.org/wiki/IPIX): the company, the keys and what the programs could save
- [IPIX Wizard 2.0 user manual](https://archive.org/details/manualzilla-id-5747899): how a picture is made and put on a web page, with the MIME types
- [TrID definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/b/bitmap-ipx.trid.xml): the first bytes

## Samples

- In the collection [pronom-research](https://github.com/glepore70/pronom-research/tree/2217b83abef3a2eb9b0b39f0b8b4b5ec798d3fc0/sample_files/i/ipx): [`bckrm_03_lores.ipx`](https://github.com/glepore70/pronom-research/blob/2217b83abef3a2eb9b0b39f0b8b4b5ec798d3fc0/sample_files/i/ipx/bckrm_03_lores.ipx) (64,220 bytes), [`front_01_java.ipx`](https://github.com/glepore70/pronom-research/blob/2217b83abef3a2eb9b0b39f0b8b4b5ec798d3fc0/sample_files/i/ipx/front_01_java.ipx) (67,020 bytes), [`front_03_lores.ipx`](https://github.com/glepore70/pronom-research/blob/2217b83abef3a2eb9b0b39f0b8b4b5ec798d3fc0/sample_files/i/ipx/front_03_lores.ipx) (72,844 bytes)

## Original software

- [IPIX Interactive Studio 1.1](https://archive.org/details/interactive-studio-full-win-1-1) for Windows
- Perhaps a changed copy: [iPIX Real Estate Wizard 3.5.0](https://archive.org/details/real-estate-wizard_3_5_0) (2004). Its description suggests that the program no longer asks for its key
- Changed copy: [iPIX Wizard 2.0, Nikon edition](https://archive.org/details/ipxwiznk) (2000) for Windows. The item holds a crack beside the installer. No unchanged copy of this edition was found

## Related formats

- [QuickTime VR panorama](../q/quicktime-vr-panorama.md): Apple's format for the same kind of picture

## Technical specification

The inside of the file is not described in the sources opened here.

The manual also names a second kind of file, `.ips` (IPScript), with the MIME type `application/x-ipscript`. It moves the view of a picture by itself.

## Open questions and notes

- Not checked: a list of file endings gives `.bub` for spherical panoramas and "Photobubble" files of iPIX, and `.aut` for another iPIX file.

## Sources

- Date: no source
- [Wikipedia: IPIX](https://en.wikipedia.org/wiki/IPIX)
- [IPIX Wizard 2.0 user manual](https://archive.org/details/manualzilla-id-5747899)
- [TrID definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/b/bitmap-ipx.trid.xml)
