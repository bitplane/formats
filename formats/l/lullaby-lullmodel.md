---
id: lullaby-lullmodel
name: "Lullaby model (LULLMODEL)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["lullmodel"]
mime_types: []
platforms: ["Android", "iOS", "Linux", "Windows"]
developers: ["Google"]
first_released: "<=2018"
date_basis: "sourced limit: the schema is in the public source since 16 February 2018"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples"]
---

# Lullaby model (LULLMODEL)

A 3D model of Lullaby, a library by Google for virtual and augmented reality. A file holds the shapes for one or more levels of detail, the materials, the bones and, if wanted, the textures. The list of 3D Object Converter knows it from an app for the film Avengers: Endgame.

## How to recognise it

By the ending. It is a FlatBuffers file; the schema sets no four-letter mark, so there is no signature.

## Versions and variants

| Ending | 3D Object Converter | What it takes | First named there |
|---|---|---|---|
| `.lullmodel` | loads | shapes, texture coordinates | 11.80, July 2026 |

## What opens it

| Program | What it does |
|---|---|
| [Lullaby](https://github.com/google/lullaby/tree/18d76bee62014057d5f5547d7e87f9508a90bcb9) (Apache License 2.0, no longer maintained) | loads it; its model pipeline makes it out of FBX and other files |
| 3D Object Converter (Windows, closed) | reads it, by its list |

## Documentation

The schema is the specification:

- [model_def.fbs](https://github.com/google/lullaby/blob/18d76bee62014057d5f5547d7e87f9508a90bcb9/schemas/lull/model_def.fbs): the file
- [skeleton_def.fbs](https://github.com/google/lullaby/blob/18d76bee62014057d5f5547d7e87f9508a90bcb9/schemas/lull/skeleton_def.fbs): the bones
- [model_asset.cc](https://github.com/google/lullaby/blob/18d76bee62014057d5f5547d7e87f9508a90bcb9/lullaby/systems/model_asset/model_asset.cc): the code that loads it
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html) and [its history](http://3dconverter.synology.me/3doc/history-h.html)

## Samples

- No finished file was found. The example [hello_model](https://github.com/google/lullaby/blob/18d76bee62014057d5f5547d7e87f9508a90bcb9/lullaby/examples/hello_model/data/crabby.fbx) has the FBX file from which one is built.

## Original software

- [The model pipeline](https://github.com/google/lullaby/blob/18d76bee62014057d5f5547d7e87f9508a90bcb9/lullaby/tools/model_pipeline/main.cc), the tool that writes the files, in source

The tool was not built for this page.

## Related formats

- [FBX](../f/fbx.md): what the example starts from
- [glTF](../g/gltf.md): the open format for the same purpose

## Technical specification

The file is one FlatBuffers table, `ModelDef`:

| Field | Meaning |
|---|---|
| `version` | number of the layout, normally 1 |
| `lods` | the model once for each level of detail |
| `skeleton` | the bones |
| `bounding_box` | smallest and largest corner |
| `textures` | textures, which can lie inside the file |

Each level of detail has:

| Field | Meaning |
|---|---|
| `vertex_data` | the corners as raw bytes |
| `vertex_attributes` | what the bytes of a corner mean |
| `num_vertices` | number of corners |
| `interleaved` | true if the values of one corner lie together |
| `indices16` or `indices32` | the triangles as numbers of corners |
| `ranges` | which part of the indices belongs to which part of the model |
| `materials` | the look of each part |
| `shader_to_mesh_bones` | which bones are used by the corners |
| `blend_shapes`, `blend_attributes` | other positions and normals for the same corners, to blend between |
| `aabbs` | a box around each part |

## Open questions and notes

The same repository has a successor, Redux, with the ending `.rxmodel` and a similar schema. The list calls the engine "Foundation Engine"; nothing on that name was found.

The name was searched for by itself on archive.org, the repositories of GitHub and the web on 28 December 2026; what was found is linked above.

## Sources

- [model_def.fbs](https://github.com/google/lullaby/blob/18d76bee62014057d5f5547d7e87f9508a90bcb9/schemas/lull/model_def.fbs)
- [skeleton_def.fbs](https://github.com/google/lullaby/blob/18d76bee62014057d5f5547d7e87f9508a90bcb9/schemas/lull/skeleton_def.fbs)
- [model_asset.cc](https://github.com/google/lullaby/blob/18d76bee62014057d5f5547d7e87f9508a90bcb9/lullaby/systems/model_asset/model_asset.cc)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
- [its history](http://3dconverter.synology.me/3doc/history-h.html)
