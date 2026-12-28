---
id: pro-motion-project
name: "Pro Motion project"
also_known_as: []
kinds: ["animation", "document, catalogue or container"]
extensions: ["pmp"]
mime_types: []
platforms: ["Windows"]
developers: ["Cosmigo"]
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
needs: ["date", "specification", "samples"]
---

# Pro Motion project

A project of the pixel art program Pro Motion, with layers, animation and tile maps. The maker has published no full description, but explained the parts in his forum.

## How to recognise it

A ZIP file with a member named `~pmotion.pmp`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Pro Motion | Loads and saves it |
| Any ZIP program | Takes out the parts |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Answer of the maker](https://community.cosmigo.com/t/file-format-of-pmp-files/1451) in the Pro Motion forum, December 2023

## Samples

None recorded yet.

## Original software

- [Pro Motion 4.0.1](https://archive.org/details/pm401ed_zip) (1999) for Windows. The package was not unpacked for this page, and whether this version already saves projects isn't known. The technical part of its [manual](https://archive.org/details/ETC3209) (1998) doesn't name them.
- [Pro Motion 4.2](https://archive.org/details/pm42fd_zip) (June 2000), demo version for Windows
- [Pro Motion today](https://www.cosmigo.com/pixel_animation_software/downloads), the maker's page, with a free edition

## Related formats

- [Pro Motion animation (MWF)](../p/pro-motion-animation.md)
- [Pro Motion tile map](../p/pro-motion-tile-map.md)
- [Pro Motion sprite](../p/pro-motion-sprite.md)
- [FLI / FLC (Autodesk Animator)](../f/fli-flc.md)

## Technical specification

| Member | Content |
|---|---|
| `~pmotion.pmp` | Settings in the form of a Windows INI file. The section `[settings]` has the main ones, among them those for tiles, which begin with `tileMapping.`. The section `[layers]` has `layerCount` and settings for each layer |
| `~pmotion.layer-X.pmd` | Pixels of layer X in all pictures of the animation, as an [FLC](../f/fli-flc.md) file |
| `~pmotion.tlc` | The set of tiles, as a Windows bitmap |
| `~pmotion.tls` | A code for each tile |
| `~layer-0~tilemap-X.stm` | Tile numbers for each picture of the layer, see [Pro Motion tile map](../p/pro-motion-tile-map.md) |
| `~pmotion.brc` | Brushes. Not described |

## Open questions and notes

- The answer in the forum gives `.tlc` for the set of tiles and `.tls` for the codes. The documentation uses `.tlc` for the codes, so the two may have been mixed up in the answer.
- Pro Motion stores a time for each picture in FLC files, in bytes 8 and 9 of the picture's head. The [documentation](https://www.cosmigo.com/promotion/docs/onlinehelp/technicalInfos.htm) describes it.
- Still to find: layout of the brush file

## Sources

- Date: no source
- [Answer of the maker](https://community.cosmigo.com/t/file-format-of-pmp-files/1451)
