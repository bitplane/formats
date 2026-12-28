---
id: indigo-scene-igs
name: "Indigo scene"
also_known_as: ["Indigo Renderer Scene", "Packed Indigo Scene", "Indigo Material", "Indigo Queue"]
kinds: ["3D model or scene"]
extensions: ["igs", "pigs", "igm", "pigm", "igq", "pigq"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["Glare Technologies"]
first_released: "<=2009"
date_basis: "date of the [technical reference](http://www.indigorenderer.com/sites/default/files/indigo_technical_reference.pdf) for version 2.0"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Indigo scene

The scene files of Indigo Renderer, a program that computes pictures by following light. A scene is an XML text with the camera, lights, materials, meshes and placed objects. The same language is used for single materials, and a packed form keeps a scene together with its models and textures.

## How to recognise it

`.igs` is XML text whose outermost element is `scene`; parts of a scene that are pulled in from other files have `scenedata`. A queue (`.igq`) has `render_queue`. The packed forms are archives that a program such as 7-Zip opens.

## Versions and variants

| Ending | Contents |
|---|---|
| `.igs` | scene |
| `.pigs` | packed scene, with models and textures |
| `.igm` | material |
| `.pigm` | packed material, with its textures |
| `.igq` | queue of scenes to be computed one after the other |
| `.pigq` | packed queue |

Meshes are often kept in separate `.igmesh` files, results in `.igi` files; both have their own pages.

## What opens it

| Program | What it does |
|---|---|
| Indigo Renderer | the program itself |
| Blendigo | add-on of the maker for Blender, writes scenes and queues; its source is public |

No reader by others was found in a search on GitHub for "indigo renderer" and "igs scene".

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Indigo technical reference](http://www.indigorenderer.com/sites/default/files/indigo_technical_reference.pdf): all elements, for version 2.0, by Nicholas Chapman, 15 July 2009
- [Indigo file types](https://www.indigorenderer.com/documentation/manual/indigo-interface/indigo-file-types): the maker's list of endings
- [export/include.py](https://github.com/glaretechnologies/blendigo/blob/15770b6cb57f979ce9a444342b814caabc3523d0/sources/indigo_exporter/export/include.py), [export/geometry.py](https://github.com/glaretechnologies/blendigo/blob/15770b6cb57f979ce9a444342b814caabc3523d0/sources/indigo_exporter/export/geometry.py) and [operators/\_\_init\_\_.py](https://github.com/glaretechnologies/blendigo/blob/15770b6cb57f979ce9a444342b814caabc3523d0/sources/indigo_exporter/operators/__init__.py) of Blendigo: how the maker's own exporter writes scenes

## Samples

None recorded yet.

## Original software

- [Indigo Renderer 4.4.18 for Windows](https://downloads.indigorenderer.com/dist/beta/IndigoRenderer_4.4.18_Setup.exe)
- [the same for macOS](https://downloads.indigorenderer.com/dist/beta/IndigoRenderer4.4.18.dmg)
- [the same for Linux](https://downloads.indigorenderer.com/dist/beta/IndigoRenderer_v4.4.18.tar.gz)
- the maker's [page of downloads](https://www.indigorenderer.com/download-indigo-renderer)

None of them was opened for this page.

## Related formats

- [Indigo Renderer mesh](../i/indigo-mesh.md): binary meshes that a scene refers to
- [Indigo Image (IGI)](../i/indigo-image-igi.md): pictures the program computes

## Technical specification

Values stand as text inside elements, not in attributes, except in embedded meshes. Lengths are in metres. A thing must be defined before another element names it.

**Elements of a scene**

| Element | Contents |
|---|---|
| `renderer_settings` | size of the picture (`width`, `height`), limits such as `halt_time`, and further settings, all optional |
| `background` | light of one kind from all around |
| `skylight` | sun and sky: `sundir`, `turbidity` |
| `env_map` | picture as surroundings, with the layout `lat_long` or `spherical` |
| `tonemapping` | one of `linear`, `reinhard`, `camera` |
| `camera` | `pos`, `up`, `forwards`, `aperture_radius`, `focus_distance`, `aspect_ratio`, `sensor_width`, `lens_sensor_dist`, `white_balance` and others |
| `medium` | what light passes through inside a body |
| `material` | `name` and one kind, for example `diffuse`, `specular`, `phong`, `glossy_transparent`, `diffuse_transmitter`, `blend`, `null_material` |
| `mesh` | `name`, then `embedded` or `external` |
| `model` | places a mesh in the scene |
| `meshlight` | mesh that gives light |
| `exit_portal` | opening through which light comes in |
| `sphere` | `center`, `radius`, `material_name` |
| `include` | `pathname` of another file whose elements are read here |

**Texture.** A material refers to a texture with `uv_set`, `path`, `exponent` and the numbers `a`, `b` and `c`. A stored value x becomes g = x to the power of `exponent`, and the result is a g² + b g + c.

**Embedded mesh.** `expose_uv_set` gives a set of texture positions a name (`index`, `name`). Then come the vertices as `vertex` elements with the attributes `pos`, `normal` and `uv0`, `uv1` and so on. `triangle_set` has a `material_name` and `tri` elements with three vertex numbers each, counted from 0; only vertices that stand earlier in the file may be used.

**External mesh.** `path` names a file; the reference lists `.obj`, `.3ds`, `.ply` and `.igmesh`.

**Model.** `pos` is the place, `scale` a factor and `rotation` a 3 by 3 `matrix`, written row by row and multiplied with column vectors. Since version 0.9 the matrix need not be a rotation, only invertible; Blendigo writes the scale into it and leaves `scale` at 1. `mesh_name` names the mesh. In the reference's example of a camera `up` is 0 0 1. For moving objects Blendigo writes several keyframes, each with `time`, `pos` and `rotation_quaternion`, which is given as an `axis` and an `angle`.

**Queue.** Each `item` of a `render_queue` has `scene_path`, `halt_time`, `halt_spp`, `output_path` and `seed`.

## Open questions and notes

- The reference is from 2009. Elements that came later are not covered here.
- Blendigo writes the placed objects to a second file, `objects.igs`, that the scene includes.
- The names inside a packed scene, and which file in it is the main one, were not found.

## Sources

- [core/\_\_init\_\_.py](https://github.com/glaretechnologies/blendigo/blob/15770b6cb57f979ce9a444342b814caabc3523d0/sources/indigo_exporter/core/__init__.py)
- [Indigo technical reference](http://www.indigorenderer.com/sites/default/files/indigo_technical_reference.pdf)
- [Indigo file types](https://www.indigorenderer.com/documentation/manual/indigo-interface/indigo-file-types)
- [export/include.py](https://github.com/glaretechnologies/blendigo/blob/15770b6cb57f979ce9a444342b814caabc3523d0/sources/indigo_exporter/export/include.py)
- [export/geometry.py](https://github.com/glaretechnologies/blendigo/blob/15770b6cb57f979ce9a444342b814caabc3523d0/sources/indigo_exporter/export/geometry.py)
- [operators/\_\_init\_\_.py](https://github.com/glaretechnologies/blendigo/blob/15770b6cb57f979ce9a444342b814caabc3523d0/sources/indigo_exporter/operators/__init__.py)
