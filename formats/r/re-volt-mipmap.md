---
id: re-volt-mipmap
name: "Re-Volt BMQ"
also_known_as: ["BMQ"]
kinds: ["texture"]
extensions: ["bmq"]
mime_types: []
platforms: ["Windows"]
developers: ["Acclaim Entertainment"]
first_released: "<=1999"
date_basis: "sourced limit: demo of June 1999"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification"]
---

# Re-Volt BMQ

A file that belongs to a texture of the racing game Re-Volt. It has the name of the texture and its own ending.

## How to recognise it

Only by the ending and the name: a car with the texture `car.bmp` can have a `car.bmq` beside it. The first bytes are not known.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Re-Volt | the game itself |

## Documentation

- [RV Car Studio, `Tools.cs`](https://github.com/kallelay/RV-Car-Studio/blob/e2fbf2ce93108fb5d8b834b02375957ccb72cba2/Studio/RvStudio.Core/Tools.cs): treats the `.bmq` as a companion of the texture of a car

## Samples

In the [demo given out by IGN](https://archive.org/details/re-volt-pc-demos-1999) (June 1999), one beside the texture of each car, all of 49,208 bytes:

- [`Car.bmq` of the car Beatall](https://archive.org/download/re-volt-pc-demos-1999/Demo%2Fv0.01ign.pc.zip/ign/cars/beatall/Car.bmq)
- [`car.bmq` of the car Mite](https://archive.org/download/re-volt-pc-demos-1999/Demo%2Fv0.01ign.pc.zip/ign/cars/mite/car.bmq)

## Original software

- [Re-Volt, demos for PC of 1999](https://archive.org/details/re-volt-pc-demos-1999)

## Related formats

- [BMP](../b/bmp.md): the format of the textures
- [Re-Volt model (PRM) and world (W)](../r/re-volt-model.md): the models of the same game

## Technical specification

Not described in the source opened here.

## Open questions and notes

Not checked: a list of file endings says that the file is a Windows bitmap with a smaller copy of the texture (a mipmap), for things that are far away. No file was looked at.

## Sources

- [RV Car Studio, `Tools.cs`](https://github.com/kallelay/RV-Car-Studio/blob/e2fbf2ce93108fb5d8b834b02375957ccb72cba2/Studio/RvStudio.Core/Tools.cs)
