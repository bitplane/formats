---
id: fps-creator-entity
name: "FPS Creator entity (FPE)"
also_known_as: ["GameGuru entity"]
kinds: ["3D model or scene"]
extensions: ["fpe"]
mime_types: []
platforms: ["Windows"]
developers: ["The Game Creators"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date"]
---

# FPS Creator entity (FPE)

A text file that describes one object for games made with FPS Creator and its follower GameGuru. It names the 3D model, the textures and the scripts, and sets the size and the physics.

## How to recognise it

Text with lines of the form `name = value`. Names such as `desc`, `model`, `textured` and `scale` are typical. Lines that start with `;` are headings or remarks.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| FPS Creator, GameGuru Classic | the original programs |

## Documentation

- [Entity properties (FPE) syntax reference guide](https://gameguru.ca/guides/fpe_syntax.html): list of the names and what they do

## Samples

[torch.fpe](https://github.com/Dark-Basic-Software-Limited/FPS-Creator-Classic/blob/18dd152f7a7dcae4582cb2a112eead688c49e513/Dark%20Basic%20Pro%20Shared/Dark%20Basic%20Pro/Projects/FPSCREATOR/Files/entitybank/scifi/items/torch.fpe) and other entities in the source of FPS Creator Classic.

## Original software

[Source of FPS Creator Classic](https://github.com/Dark-Basic-Software-Limited/FPS-Creator-Classic/tree/18dd152f7a7dcae4582cb2a112eead688c49e513), for Dark Basic Pro. The licence was not found.

## Related formats

- [DirectX X file](../d/directx-x.md): the kind of model that the sample uses

## Technical specification

The model is a separate file, `torch.x` in the sample, and so are the textures. The file lies in the folder `entitybank`. A BMP picture with the same name beside it is the small picture in the list of objects; without it the list goes wrong.

| Name | Meaning |
|---|---|
| `desc` | name of the object |
| `model` | file of the 3D model |
| `textured` | picture for the surface |
| `scale` | size; 100 in the sample |
| `physics`, `phyweight`, `phyfriction` | behaviour as a solid body |
| `aimain` | main script |

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Entity properties (FPE) syntax reference guide](https://gameguru.ca/guides/fpe_syntax.html)
