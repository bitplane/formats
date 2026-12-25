---
id: view3dx-3dx
name: "View3DX object and scene (3DX, SCN)"
also_known_as: ["GlideWin object", "3DXExp export"]
kinds: ["3D model or scene"]
extensions: ["3dx", "scn"]
mime_types: []
platforms: ["Windows"]
developers: ["Michael Wimmer (Vienna University of Technology)"]
first_released: "1997"
date_basis: "sourced: [readme of View3DX](https://users.cg.tuwien.ac.at/wimmer/view3dx/readme.html), first version of 2 May 1997"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "a reader in source code"]
---

# View3DX object and scene (3DX, SCN)

Two text files for View3DX, a viewer for 3Dfx graphics cards. The 3DX file holds one or more meshes with their materials. The SCN file places such objects in a scene with lights and a camera. A plug-in for 3D Studio MAX wrote both.

## How to recognise it

A 3DX file has the line `3DX File 1.0` and then `NumObjects:`. An SCN file has the line `Actor Database` and ends with `End Database`.

## Versions and variants

The scene format changed with version 0.4 of June 1997. Since then height and depth of all coordinates are exchanged on loading, as in 3D Studio MAX. The older form is not described in the readme. The program was called GlideWin at first.

## What opens it

| Program | What it does |
|---|---|
| [View3DX](https://users.cg.tuwien.ac.at/wimmer/view3dx/readme.html) (Windows) | the original program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Readme of View3DX](https://users.cg.tuwien.ac.at/wimmer/view3dx/readme.html): describes both files with examples

## Samples

None recorded yet.

## Original software

[View3DX](https://users.cg.tuwien.ac.at/wimmer/view3dx/readme.html) and the plug-in 3DXExp for 3D Studio MAX. They were not run.

## Related formats

- [Glide 3DFX texture (3DF)](../g/glide-3dfx-texture.md), the form of its pictures beside [TGA](../t/tga.md)
- [Sherlock Holmes 3DO graphics (3DA, 3DX)](../s/sherlock-holmes-3do.md), another 3D form of that time

## Technical specification

Both files are read line by line. The order is fixed, and capitals count. A line is a comment when it begins with a space, `:`, `#` or `;`.

### 3DX

```
3DX File 1.0
NumObjects: 1
Object 0: name
Vertices: 8 TVertices: 0 Faces: 2 Materials: 1 Normals: 0
```

For each object these lists follow:

| List | Lines |
|---|---|
| `Material list:` | `Material 0: name`; `Diffuse: R: G: B: A:`; optional `Specular: R: G: B: Shininess: Shiningstrength:` (size and strength of the highlight); `Twosided:` 0 or 1; `Texture:` with a file name, `NODIFFUSE` or `NOBITMAP` |
| `Vertex list:` | `Vertex 0: X: Y: Z:` |
| `TVertex list:` | `TVertex 0: U: V:` |
| `Face list:` | `Face 0: A: B: C: AB: BC: CA:` with three point numbers and three marks for visible edges; `Smoothing:`; with places in a picture `TVFace 0: TA: TB: TC:`; with several materials `Material:` |

The names of objects and materials are those of 3D Studio MAX. `Normals:` is 1 when a direction is stored for each face, else 0. Each value follows its letter. Points are counted from 0. `Smoothing` is a number of 32 bits: faces that share a bit are shaded as one, and 0 is flat. A material number beyond the count starts again from 0.

### SCN

| Part | Content |
|---|---|
| Head | `Actor Database`; optional `ObjectFilePath:`, `Specularity:` (400 when missing), `Ambient Color: R: G: B:`, `Intensity:` |
| Counts | `Actors:` and `Lights:`; `Camera: X: Y: Z:` |
| `Light List:` | per light a name, `Type:`, `Position:` or `Direction:`, and further lines by type |
| `Actor list:` | per object `X: Y: Z:`, `Filename:` of a 3DX file; optional `Color: R: G: B: A:`, `Specular:`, `Scale:`, `Flipnormals:`, `GenerateBSP 0.1` |
| End | `End Database` |

`Color:` and `Specular:` of an actor count only for objects without materials. `Specularity:` is a factor for the highlights of all materials. The number after `GenerateBSP` is the accuracy for sorting the faces.

The kinds of light are `DIRECTIONAL`, `OMNI`, `GLDIRECTIONAL`, `GLOMNI` and `GLSPOTLIGHT`. `Attenuation:` gives A, B, C and a radius; the light falls off as 1 / (A + B·d + C·d²) at the distance d. A spotlight has `Cutoff:` in degrees and `Spotexponent:`. `Color:`, `Intensity:` and `Enable:` are optional, and the intensity may be negative.

## Open questions and notes

- The example in the readme has numbers with a decimal comma.
- No second program that reads these files was looked for in code archives.

## Sources

- [View3DX: readme](https://users.cg.tuwien.ac.at/wimmer/view3dx/readme.html)
