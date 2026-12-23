---
id: logitech-fotoman-pxn
name: "Logitech Fotoman PXN"
also_known_as: []
kinds: ["camera raw"]
extensions: ["pxn"]
mime_types: []
platforms: []
developers: ["Logitech", "Kodak"]
first_released: "1995"
date_basis: "sourced; year of the camera"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["versions", "specification", "samples"]
---

# Logitech Fotoman PXN

The raw picture file of the Logitech Fotoman Pixtura, a digital camera from 1995. The camera is a Kodak DC40 sold under Logitech's name.

## How to recognise it

Begins with `PXN`.

## Versions and variants

No versions were found.

## What opens it

| Program | What it does |
|---|---|
| [LibRaw](https://www.libraw.org/) and programs built on it | decodes the raw picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Kodak DC40/DC50/DC120](../k/kodak-dc40-dc50-dc120.md): the same camera under Kodak's name, and the same packing

## Technical specification

LibRaw unpacks it with the same routine as the Kodak DC40, called RADC. No description in words was found.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [libraw: `src/metadata/identify.cpp`](https://github.com/LibRaw/LibRaw/blob/2dba47617082c23ac149d4840457c468f0f5e632/src/metadata/identify.cpp)
- Date: [Digitalkameramuseum](https://www.digitalkameramuseum.de/en/cameras/item/logitech-fotoman-pixtura)
- <https://camera-wiki.org/wiki/Kodak_DC40>
