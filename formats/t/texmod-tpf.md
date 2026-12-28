---
id: texmod-tpf
name: "TexMod package (TPF)"
also_known_as: ["TexMod Package File", "OpenTexMod package"]
kinds: ["document, catalogue or container", "texture"]
extensions: ["tpf"]
mime_types: []
platforms: ["Windows"]
developers: ["RS"]
first_released: "2006"
date_basis: "sourced: the project page of OpenTexMod gives 2006 for TexMod"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# TexMod package (TPF)

A package of new textures for games that use Direct3D 9. The program TexMod, and later OpenTexMod, puts itself between the game and the graphics driver and swaps textures while the game runs. It knows a texture by a number worked out from its contents.

## How to recognise it

All bytes are changed in the same way, so a zip archive's `PK` followed by 3 and 4 comes out as `F4 74 A7 3B`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| TexMod, OpenTexMod | the programs that use the packages |
| [TexMod2](https://github.com/SandeMC/TexMod2/blob/d22b2794a66148d79008112b75d0e672c6472135/crates/texmod-core/src/tpf.rs) (Windows, Linux) | a new version of TexMod, reads them; the repository has a file with instructions for AI helpers (`AGENTS.md`) |
| [MGR-Recompiled](https://github.com/ginnfx/MGR-Recompiled/blob/a9111c65fe92092a281fab77ae509cb7555cff3a/tools/mods/modconv/texmod/tpf.py) (Python) | unpacks them |
| [TexModTools](https://github.com/JakobPCoder/TexModTools) | writes them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [TexModTools, `texturesToTpf.py`](https://github.com/JakobPCoder/TexModTools/blob/715dc2b39228855ba8ad07e414a67daf86c14a74/texturesToTpf.py): writes a package and explains each step

## Samples

- [Collection with TexMod packages](https://archive.org/details/texmod-stuff), for example `1-fundacion del futuro.tpf`

## Original software

- [TexMod by RS](https://www.tombraiderhub.com/tr7/modding/): offered under "TexMod" on this page on changing Tomb Raider: Legend, with instructions. The direct address is <https://www.tombraiderhub.com/tr7/modding/texmod/download/texmod.zip> (594,965 bytes)
- [uMod 2 alpha, r53](https://storage.googleapis.com/google-code-archive-downloads/v2/code.google.com/texmod/uMod_alpha_v2_r53.zip): August 2012, the open-source successor, first called OpenTexMod; it still takes `.tpf` files
- [uMod, source, r53](https://storage.googleapis.com/google-code-archive-downloads/v2/code.google.com/texmod/uMod_Source_r53.zip)
- [OpenTexMod and uMod, all versions](https://code.google.com/archive/p/texmod/downloads)

None of them was opened for this page.

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md): the usual textures inside

## Technical specification

A TPF file is a zip archive that was changed in two ways:

1. Every file in it is encrypted with the old encryption of zip (ZipCrypto). The password has 42 bytes and is the same for all packages. It is part of the source of the writer named above.
2. Then the whole archive is combined by exclusive or with the bytes A4 3F A4 3F, over and over from the first byte on.

So a reader does the second step again to get a normal zip archive, and unpacks it with the password.

The archive has no folders. Next to the textures it holds the text file `texmod.def` with one line for each texture:

`0X3263C677|name.dds`

The first part is the number of the texture that is to be replaced, as a hexadecimal number. The second is the file in the archive.

## Open questions and notes

- How TexMod works out the number of a texture isn't in the source of the writer: it takes it from the file names that TexMod gives to saved textures.
- The description rests on one writer. The two readers named above were not compared with it.

## Sources

- [TexModTools, `texturesToTpf.py`](https://github.com/JakobPCoder/TexModTools/blob/715dc2b39228855ba8ad07e414a67daf86c14a74/texturesToTpf.py)
- Date and maker: [OpenTexMod / uMod, project page](https://code.google.com/archive/p/texmod/)
