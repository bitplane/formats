---
id: rage-texture-dictionary
name: "RAGE texture dictionary"
also_known_as: ["WTD", "YTD", "XTD", "CTD"]
kinds: ["texture"]
extensions: ["wtd", "xtd", "ctd", "ytd", "dtd", "otd"]
mime_types: []
platforms: ["Windows", "Xbox 360", "PlayStation 3", "Xbox One", "PlayStation 4"]
developers: ["Rockstar Games"]
first_released: "2008"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["grandTheftAuto5TextureDictionary"]
opened_by: "library"
status: researched
needs: ["specification", "samples"]
---

# RAGE texture dictionary

Collections of textures in the later Grand Theft Auto games, from Grand Theft Auto IV on, and in Red Dead Redemption 2. RAGE is the game engine of Rockstar Games. The older games of the series used [RenderWare TXD](../r/renderware-txd.md).

## How to recognise it

The files of Grand Theft Auto V begin with `RSC7` (`52 53 43 37`). The beginning of the older ones was not found.

## Versions and variants

The first letter of the extension stands for the machine:

| Extension | Machine |
|---|---|
| `.wtd` | Windows, 32-bit |
| `.xtd` | Xbox 360 |
| `.ctd` | PlayStation 3 |
| `.ytd` | Windows, 64-bit |
| `.dtd` | Xbox One |
| `.otd` | PlayStation 4 |

## What opens it

| Program | What it does |
|---|---|
| [rage-rpf](https://docs.rs/crate/rage-rpf/0.5.1/source/src/ytd.rs) (Rust library) | reads the `.ytd` files of Grand Theft Auto V and saves the textures as DDS |
| [OpenIV](https://openiv.com/) | shows the textures; free, not open |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Grand Theft Wiki: texture archive](https://www.grandtheftwiki.com/Texture_archive)

## Samples

None found yet.

## Original software

None found yet.

## Related formats

- [RenderWare TXD](../r/renderware-txd.md): the format of the older games
- [DDS](../d/directdraw-surface.md)

## Technical specification

The layout is only in the source of rage-rpf, which was not worked through. Textures can have several sizes, and are usually packed with the DXT methods.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Grand_Theft_Auto_IV> (the game came out in 2008)
- <https://www.grandtheftwiki.com/Texture_archive>
- <https://docs.rs/crate/rage-rpf/0.5.1/source/src/ytd.rs>
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Grand Theft Auto 5 Texture Dictionary` (23 files)
