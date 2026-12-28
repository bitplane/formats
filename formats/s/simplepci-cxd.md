---
id: simplepci-cxd
name: "SimplePCI CXD"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["cxd"]
mime_types: []
platforms: ["Windows"]
developers: ["Compix"]
first_released: "~1998"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software", "specification"]
---

# SimplePCI CXD

A microscope image format from SimplePCI, a program by Compix. HCImage files of the same kind also exist. A file can hold several depths, times and channels.

## How to recognise it

Files start with `D0 CF 11 E0`, like every OLE2 file. The extension and the names of the parts inside tell it apart.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats | reads the pixels and the camera details; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats: SimplePCI & HCImage](https://bio-formats.readthedocs.io/en/stable/formats/simplepci-hcimage.html)
- [Bio-Formats: `PCIReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/PCIReader.java)

## Samples

None recorded yet.

## Original software

- [SimplePCI 6.6](https://hcimage.com/simple-pci-legacy/), Windows, now with Hamamatsu: the manuals are free, the program needs a login
- [Compix's page on SimplePCI 4.0](http://web.archive.org/web/20040221190856/http://www.cimaging.net:80/Products/_Software_-_SimplePCI/_software_-_simplepci.html), for Windows NT and 2000, saved in 2004: a description, no program

No copy was found at archive.org.

## Related formats

None known.

## Technical specification

An OLE2 file, which works like a small disk with folders. Each picture is in a part whose name starts with `Bitmap`, or in a part named `Data` below a folder named `Image`. Other parts hold the size, the time and the comments, among them `Field Count` and `Comments`.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Bio-Formats: `PCIReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/PCIReader.java)
- [Compix: SimplePCI 4.0](http://web.archive.org/web/20040221190856/http://www.cimaging.net:80/Products/_Software_-_SimplePCI/_software_-_simplepci.html)
