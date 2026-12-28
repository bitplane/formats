---
id: pixelmon-pqc
name: "Pixelmon model list (PQC)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["pqc"]
mime_types: []
platforms: []
developers: []
first_released: "<=2021"
date_basis: "sourced limit: [a file in Kotlinmon](https://github.com/landonjw/Kotlinmon/blob/bf519ca34d7bafb3e717293dae146d64e855be11/mod/src/main/resources/assets/kotlinmon/pokeballs/netball/netball.pqc), 19 June 2021"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "developer", "specification", "software that opens it"]
---

# Pixelmon model list (PQC)

Small text files that go with 3D models for Pixelmon, an addition to the game Minecraft, and for projects like it. A file names the model and its movements and says how to place it. The shapes are in other files.

## How to recognise it

It is text. A line begins with `$body`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Pixelmon image prettyfier](https://github.com/heinrich26/pixelmon_image_prettyfier/blob/214ed07defdb8f9c3fe5f74346664c2c2dacadfc/main.py) (Python) | uses only the `$body` line, to find the model |

## Documentation

- [Pixelmon image prettyfier: main.py](https://github.com/heinrich26/pixelmon_image_prettyfier/blob/214ed07defdb8f9c3fe5f74346664c2c2dacadfc/main.py): how it finds the model

## Samples

- [netball.pqc](https://github.com/landonjw/Kotlinmon/blob/bf519ca34d7bafb3e717293dae146d64e855be11/mod/src/main/resources/assets/kotlinmon/pokeballs/netball/netball.pqc) in Kotlinmon
- [bike.pqc](https://github.com/GenerationsMod/Generations-Core/blob/c0af19c476c0dd243910735ddcb4543689cf1e22/common/src/main/resources/assets/generations_core/models/bikes/bike.pqc) in Generations Core
- [cell.pqc](https://github.com/Jondoty/Hoenn/blob/55f5b0c7d91628f912746ca1e8e7eeae263f5c19/Pixelmon%20Hoenn%20Resource%20Pack/assets/pixelmon/models/blocks/cell/cell.pqc) in a resource pack for Pixelmon

## Original software

None recorded yet.

## Related formats

- [Valve studiomdl data (SMD, VTA)](../v/valve-studiomdl-data-smd.md): the text form of the models that these files name

## Technical specification

No description was found. These lines stand in the three samples:

| Line | Example | Likely meaning |
| --- | --- | --- |
| `$body` | `$body netball.smd` | file with the model; `.smd`, `.smdx` or `.bmd` |
| `$anim` | `$anim idle idle.smdx` | name of a movement and its file |
| `$scale` | `$scale 0.1 0.1 0.1` | size; one number or three |
| `$rotation` | `$rotation 90 0 0` | turn |
| `$position` | `$position 0 1 0` | place |

## Open questions and notes

- Lists of file endings give `.pqc` to "PokeQuest (Nintendo Wii)". No such game file was found, and whether it is the same format isn't known.

## Sources

- [Pixelmon image prettyfier: main.py](https://github.com/heinrich26/pixelmon_image_prettyfier/blob/214ed07defdb8f9c3fe5f74346664c2c2dacadfc/main.py)
