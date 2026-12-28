---
id: kadokawa-ctx
name: "CTX 10 texture (Kadokawa)"
also_known_as: []
kinds: ["texture"]
extensions: ["ctx"]
mime_types: []
platforms: ["Nintendo 3DS"]
developers: ["Kadokawa Games"]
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

# CTX 10 texture (Kadokawa)

The textures of Kadokawa games on the Nintendo 3DS, for example the one of the series High School DxD.

## How to recognise it

Begins with the text `CTX 10`, a space and a zero byte.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Kuriimu2](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Kadokawa/plugin_kadokawa/Images/Ctx.cs) (Windows, Linux, macOS) | shows, exports and replaces the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Kuriimu2, `Ctx.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Kadokawa/plugin_kadokawa/Images/Ctx.cs) and [`CtxSupport.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Kadokawa/plugin_kadokawa/Images/CtxSupport.cs): the only reader found

## Samples

None recorded yet.

## Original software

Not found: archive.org was searched for games by Kadokawa Games for the Nintendo 3DS. The web archive's list of kadokawagames.co.jp shows only product pages and pictures.

## Related formats

- [CTXB texture (Grezzo)](../g/grezzo-ctxb.md) and [STEX texture (Atlus)](../a/atlus-stex.md): other textures of the console that use the same numbers for the format

## Technical specification

Numbers have 4 bytes, low byte first.

| Offset | Meaning |
|---|---|
| 0x00 | `CTX 10`, space, zero (8 bytes) |
| 0x08 | width, height |
| 0x10 | width, height again |
| 0x18 | not known |
| 0x1C | order of the parts of a pixel (2 bytes), type of a pixel (2 bytes) |
| 0x20 | not known |
| 0x24 | size of the pixels |
| 0x40 | pixels |

The two numbers for the format are the ones of OpenGL on this console:

| Order | | Type | |
|---|---|---|---|
| 0x6752 | red, green, blue, alpha | 0x1401 | 8 bits for a part |
| 0x6754 | red, green, blue | 0x8033 | 4 bits for a part |
| 0x6756 | alpha | 0x8034 | 5 bits for a colour, 1 of alpha |
| 0x6757 | grey | 0x8363 | 5, 6 and 5 bits |
| 0x6758 | grey and alpha | 0x6760 | 4 bits each of grey and alpha |
| 0x675A | ETC1 | 0x6761 | 4 bits. The low half of a byte is the first pixel |
| 0x675B | ETC1 with alpha | | |

The pixels are in tiles of 8 × 8, one row of tiles after the other.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Kuriimu2, `Ctx.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Kadokawa/plugin_kadokawa/Images/Ctx.cs)
- [`CtxSupport.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Kadokawa/plugin_kadokawa/Images/CtxSupport.cs)
