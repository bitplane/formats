---
id: godot-texture
name: "Godot texture (STEX / CTEX)"
also_known_as: []
kinds: ["texture"]
extensions: ["stex", "ctex"]
mime_types: []
platforms: ["Godot Engine"]
developers: []
first_released: "~2018"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["godotBitmapsContainer"]
opened_by: "open tool"
status: researched
needs: ["date", "specification", "samples"]
---

# Godot texture (STEX / CTEX)

The texture files that the game engine Godot makes when it imports a picture. They are for the engine's own use.

## How to recognise it

| Signature | Meaning | Source |
|---|---|---|
| `GDST` | Godot 3 | GDRE Tools |
| `GD3T`, `GDAT` | Godot 3, 3D textures and lists of textures | GDRE Tools |
| `GST2` | Godot 4 | GDRE Tools |
| `GSTL` | Godot 4, 3D textures and others | GDRE Tools |

Extension `.stex` or `.ctex`; Godot 4 uses `.ctex`.

## Versions and variants

See the table above.

## What opens it

| Program | What it does |
|---|---|
| [GDRE Tools](https://github.com/GDRETools/gdsdecomp) (C++) | loads textures of Godot 3 and 4 and saves them as pictures |
| PNGCrushCS (C#) | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Godot: CompressedTexture2D](https://docs.godotengine.org/en/stable/classes/class_compressedtexture2d.html)
- [GDRE Tools: `texture_loader_compat.cpp`](https://github.com/GDRETools/gdsdecomp/blob/master/compat/texture_loader_compat.cpp), source code

## Samples

None recorded yet.

## Original software

- [Godot](https://godotengine.org/), open source; writes the format

## Related formats

- [PNG](../p/png.md), [WebP](../w/webp.md): may be inside

## Technical specification

GDRE Tools' source shows that the header has flags for how the pixels are stored: as a PNG or WebP picture, or in another form.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- <https://github.com/GDRETools/gdsdecomp/blob/master/compat/texture_loader_compat.cpp>
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/GodotTexture`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/GodotTexture)
- [Godot: CompressedTexture2D](https://docs.godotengine.org/en/stable/classes/class_compressedtexture2d.html)
