---
id: enfusion-imageset
name: "Enfusion image set"
also_known_as: ["imageset"]
kinds: ["document, catalogue or container", "texture"]
extensions: ["imageset"]
mime_types: []
platforms: ["Windows"]
developers: ["Bohemia Interactive"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "documentation only"
status: researched
needs: ["date", "samples", "software that opens it"]
---

# Enfusion image set

Text file that names the pictures in a texture atlas. The Enfusion engine of the game DayZ uses it for icons and other parts of the screen. The pixels are in an [Enfusion DDS texture](../e/enfusion-edds.md) file.

## How to recognise it

Text that begins with `ImageSetClass {`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| DayZ | uses the files in `gui/imagesets/` |

## Documentation

- [Imageset format](https://github.com/CAD4Z/enfusion-skills/blob/2f5019fdf0abd133bf84d33461fa1ad41b650ace/skills/dayz-ui/reference/imageset-format.md), a description for people who make DayZ mods
- [DayZ Modding Wiki](https://github.com/StarDZ-Team/DayZ-Modding-Wiki/tree/e8d971e3941c274befdd6596baba2e5119efb3e4): has a chapter `05-config-files/04-imagesets.md` in several languages

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Enfusion DDS texture](../e/enfusion-edds.md): the texture that an image set cuts up

## Technical specification

From the description for mod makers. The file uses names and curly brackets, as `.layout` files do. It is not XML. The outer block is `ImageSetClass`:

| Part | Meaning |
|---|---|
| `Name` | name by which a layout finds the set |
| `RefSize` | width and height of the texture |
| `Textures` | one `ImageSetTextureClass` for each texture, with `mpix` and `path` |
| `Images` | one `ImageSetDefClass` for each picture, with `Name`, `Pos`, `Size` and `Flags` |
| `Groups` | groups of pictures; may be left out |

`path` has the name of an `.edds` file, with an identifier in curly brackets before it. `Pos` and `Size` are in pixels of `RefSize`. `mpix 0` is the normal texture. Higher numbers are for textures of a higher resolution.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Imageset format](https://github.com/CAD4Z/enfusion-skills/blob/2f5019fdf0abd133bf84d33461fa1ad41b650ace/skills/dayz-ui/reference/imageset-format.md)
- [DayZ Modding Wiki](https://github.com/StarDZ-Team/DayZ-Modding-Wiki/tree/e8d971e3941c274befdd6596baba2e5119efb3e4)
