---
id: uniz-zcode
name: "UnizMaker sliced model (ZCode)"
also_known_as: [".zcode", "UnizMaker IBEE"]
kinds: ["raster"]
extensions: ["zcode"]
mime_types: []
platforms: []
developers: ["Uniz"]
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
needs: ["date", "samples", "original software"]
---

# UnizMaker sliced model (ZCode)

The print file of the resin 3D printer Uniz IBEE, written by the program UnizMaker. It is a ZIP archive with one PNG picture per layer, a settings file in XML and the printer commands.

## How to recognise it

A ZIP archive with `task.xml`, `lcd.gcode` and `preview.png`.

## Versions and variants

None known.

## What opens it

| Program | What it does |
|---|---|
| [UVtools](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/README.md) (C#) | reads and writes it, says its list of formats |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- UVtools: [ZCodeFile.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/ZCodeFile.cs), a reader and writer, from which the layout below is taken

Nothing published by the maker was found.

## Samples

None recorded yet.

## Original software

UnizMaker

## Related formats

- [Zortrax Inkspire sliced model (ZCodex)](../z/zortrax-zcodex.md): a different file with a similar name
- [Creation Workshop and NovaMaker sliced model (CWS)](../c/creation-workshop-cws.md): another ZIP archive with pictures and commands

## Technical specification

| Entry | Content |
|---|---|
| `task.xml` | the settings |
| `lcd.gcode` | the commands for the printer; the text is encrypted line by line |
| `preview.png` | picture of the model |
| `1.png`, `2.png` … | the layers |

`task.xml` has an outermost element `Print` with three parts:

- `Device`: `width` and `height` in pixels, `z` (height of the print space), `type`, `pixel_size`
- `Profile`: a name, and `Slice` with the number of bottom layers, exposures, waits, lift movements, layer `thickness`, smoothing and light power
- `Job`: `name`, `previewImage`, `layers`, `time`, `volumn` (spelled like that), `thickness`, `price`, `weight`

The pictures and the settings are plain; only the commands are encrypted.

**Commands.** Each line of the G-code is encrypted by itself with RSA in blocks of 64 bytes and written as one line of Base64. Before that a block is filled up: the bytes 0 and 1, then as many bytes 255 as needed, then a 0, then the text in UTF-8. So a line can have at most 61 bytes. Empty lines and comments are left out. The writer uses the private key and a reader needs the public one. Both are the same for all files and stand in [ZCodeFile.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/ZCodeFile.cs).

## Open questions and notes

- No second reader has been compared.

## Sources

- Date: no source
- [UVtools](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/README.md): list of formats
- [ZCodeFile.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/ZCodeFile.cs): the reader and writer
