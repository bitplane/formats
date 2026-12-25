---
id: open-sla-osla
name: "Open SLA binary file (OSLA)"
also_known_as: [".osla", "OSLATiCo"]
kinds: ["raster"]
extensions: ["osla"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["Tiago Conceição"]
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

# Open SLA binary file (OSLA)

A general file for the layers of a resin 3D print, made by the author of the program UVtools as an open form that any printer could use. It has a header, previews, a table of layers, the layer pictures in a choice of codings, and the printer commands as text.

## How to recognise it

The first eight bytes are `OSLATiCo`. The file ends with `;OSLATiCo`.

## Versions and variants

The version number in the file is 0 in the version read for this page.

## What opens it

| Program | What it does |
|---|---|
| [UVtools](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/README.md) (C#) | the program the format belongs to; reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OSLAFile.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/OSLAFile.cs): the reader and writer, with comments

## Samples

None recorded yet.

## Original software

[UVtools](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/README.md)

## Related formats

- [UVJ (vendor-neutral resin printer file)](../u/uvj-uv-resin-printer.md): another form that isn't tied to a maker
- [Elegoo GOO sliced model](../e/elegoo-goo.md): an open form made by the maker of a printer

## Technical specification

Numbers are stored low byte first; texts have a fixed length and are filled up with zero bytes.

**First block:** `OSLATiCo`; version (16 bits); date of making (20 bytes); program that made it (50 bytes); date of the last change (20); program that made the change (50).

**Header:** it starts with its own size, so that a reader can step over fields it doesn't know. Then width and height in pixels; height of the print space and size of the screen in mm, as floats; mirroring (one byte: 1 for left and right, 2 for up and down, 3 for both); kind of preview data and kind of layer data (16 bytes of text each); size of a preview entry and number of previews; layer height; number of bottom layers (16 bits); number of layers; size of an entry in the layer table; position of the table; position of the printer commands; print time; amount and cost of the resin; names of the resin and the printer (50 bytes each).

**Custom table:** a size and that many bytes, free for the makers of printers.

**Previews:** width and height (16 bits each), number of bytes (32 bits), then the data. The usual kind is `RGB565`.

**Layer table:** an entry has the position of the picture data; the height of the layer; heights and speeds of the lift and retract moves; waiting times; exposure; light power (1 byte); number of lit pixels; and the rectangle that holds them (x, y, width, height).

**A picture** is its size (32 bits) and the data in the form the header names. `PNG` is the usual one.

**Printer commands:** the size (32 bits) and G-code as text.

## Open questions and notes

UVtools is the reader and writer at the same time. No second program that uses the format has been looked for.

## Sources

- Date: no source
- [UVtools](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/README.md)
- [OSLAFile.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/OSLAFile.cs)
