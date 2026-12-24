---
id: mine-imator-files
name: "Mine-imator project, object and model"
also_known_as: ["Mine-imator model", "Mine-imator object", "Mine-imator particles", "Mine-imator keyframes"]
kinds: ["3D model or scene", "animation"]
extensions: ["miobject", "mimodel", "miparticles", "miproject", "miframes", "mproj", "mani", "object", "particles", "keyframes"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["stuffbydavid"]
first_released: "<=2012"
date_basis: "sourced limit: the program came out in 2012; its JSON files are younger, the year is not known"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "date"]
---

# Mine-imator project, object and model

Mine-imator makes animated films in the look of the game Minecraft. Its files are JSON: a project, or an object, a particle effect or a piece of movement saved from a project, and models that are built from blocks.

## How to recognise it

- JSON text. Projects, objects and the like have a number `format` in the outer object.
- A model has `name`, `texture`, `texture_size` and `parts` in the outer object.

## Versions and variants

| Ending | Content |
|---|---|
| `.miproject` | project |
| `.miobject` | object with its movement and the things it needs |
| `.miparticles` | particle effect |
| `.miframes` | keyframes |
| `.mimodel` | model made of parts and blocks |
| `.mproj`, `.mani`, `.object`, `.particles`, `.keyframes` | binary files of versions before 1.1.0 |

A ZIP archive with one of these files and its pictures can be opened too.

## What opens it

| Program | What it does |
|---|---|
| Mine-imator | opens and writes all; opens its older binary files |
| Modelbench | editor for the `.mimodel` form, as its authors describe it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Reading of a model: [model_file_load.gml](https://github.com/stuffbydavid/Mine-imator/blob/eda12dd0db7cb5892fc068491c60259dba0aa154/GmProject/scripts/model_file_load/model_file_load.gml), [model_file_load_part.gml](https://github.com/stuffbydavid/Mine-imator/blob/eda12dd0db7cb5892fc068491c60259dba0aa154/GmProject/scripts/model_file_load_part/model_file_load_part.gml), [model_file_load_shape.gml](https://github.com/stuffbydavid/Mine-imator/blob/eda12dd0db7cb5892fc068491c60259dba0aa154/GmProject/scripts/model_file_load_shape/model_file_load_shape.gml)
- Reading of projects and objects: [project_load.gml](https://github.com/stuffbydavid/Mine-imator/blob/eda12dd0db7cb5892fc068491c60259dba0aa154/GmProject/scripts/project_load/project_load.gml), [asset_load.gml](https://github.com/stuffbydavid/Mine-imator/blob/eda12dd0db7cb5892fc068491c60259dba0aa154/GmProject/scripts/asset_load/asset_load.gml); of particles: [particles_load.gml](https://github.com/stuffbydavid/Mine-imator/blob/eda12dd0db7cb5892fc068491c60259dba0aa154/GmProject/scripts/particles_load/particles_load.gml)

## Samples

None recorded yet.

## Original software

- [Mine-imator on GitHub](https://github.com/stuffbydavid/Mine-imator)

## Related formats

- [Blockbench project (BBMODEL)](../b/blockbench-project-bbmodel.md) – project file of another program for block models

## Technical specification

**Project and object.** Keys of the outer object: `format`, `project`, `render`, `background`, `markers`, `templates`, `timelines`, `resources`. The program refuses a file whose `format` is higher than its own.

**Model.** Besides the four keys above a model can have `description`, `texture_material`, `texture_normal`, `player_skin`, `scale`, `model_color` and `floor_box_uvs`.

| Part of a model | Keys |
|---|---|
| position | `position` (needed), `rotation`, `scale` |
| colour | `color_inherit`, `color_blend`, `color_alpha`, `color_emissive`, `color_mix`, `color_mix_percent` |
| display | `depth`, `visible`, `locked`, `backfaces`, own `texture` and `texture_size` |
| `bend` | a joint: `offset`, `end_offset`, `size`, `part` (which end moves: right, left, front, back, upper, lower), `axis`, limits of the angles, `invert`, `inherit_bend` |
| content | `shapes`, and `parts` for parts that hang on this one |

| Shape | Keys |
|---|---|
| all | `type` (`block` or `plane`), `from`, `to` (two corners), `uv` |
| changes | `inflate`, `texture_mirror`, `invert`, `position`, `rotation`, `scale`, `bend` |
| display | `hide_front`, `hide_back`, `face_camera`, `item_bounce`, `wind` |
| plane | `3d`: give the picture a thickness of one unit |

Each part must have a name that no other part has. Coordinates are x, y, z with y pointing up; the program itself works with z up and changes the two on loading. `uv` counts in pixels of the texture.

## Open questions and notes

- The binary files of the older versions were not studied.
- The description comes from the program's own code. A search on GitHub found the related programs Modelbench and Mine-imator-world-importer, but no independent reader.

## Sources

- Date: <https://github.com/stuffbydavid/Mine-imator/blob/eda12dd0db7cb5892fc068491c60259dba0aa154/README.md>
- [model_file_load.gml](https://github.com/stuffbydavid/Mine-imator/blob/eda12dd0db7cb5892fc068491c60259dba0aa154/GmProject/scripts/model_file_load/model_file_load.gml)
- [model_file_load_part.gml](https://github.com/stuffbydavid/Mine-imator/blob/eda12dd0db7cb5892fc068491c60259dba0aa154/GmProject/scripts/model_file_load_part/model_file_load_part.gml)
- [model_file_load_shape.gml](https://github.com/stuffbydavid/Mine-imator/blob/eda12dd0db7cb5892fc068491c60259dba0aa154/GmProject/scripts/model_file_load_shape/model_file_load_shape.gml)
- [project_load.gml](https://github.com/stuffbydavid/Mine-imator/blob/eda12dd0db7cb5892fc068491c60259dba0aa154/GmProject/scripts/project_load/project_load.gml)
- [asset_load.gml](https://github.com/stuffbydavid/Mine-imator/blob/eda12dd0db7cb5892fc068491c60259dba0aa154/GmProject/scripts/asset_load/asset_load.gml)
- [particles_load.gml](https://github.com/stuffbydavid/Mine-imator/blob/eda12dd0db7cb5892fc068491c60259dba0aa154/GmProject/scripts/particles_load/particles_load.gml)
