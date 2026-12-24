---
id: art-studio
name: "Art Studio"
also_known_as: ["OCP Art Studio"]
kinds: ["raster"]
extensions: ["art", "aas", "hpi"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["Oxford Computer Publishing", "James Hutchby"]
first_released: "1986"
date_basis: "sourced"
registry_ids:
  just_solve: "Art Studio"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["artStudio"]
opened_by: "open tool"
status: researched
needs: []
---

# Art Studio

Art Studio is a raster image format associated with the Art Studio drawing program for Commodore 64 computers. 

This is an uncompressed format. On platforms that use filename extensions, uncompressed files use extension .art or .aas.

## How to recognise it

Uncompressed files begin with `00 20`. They have 9,002 or 9,009 bytes. RECOIL also reads 9,003 bytes with the same layout, for `.hpc` files.

Names other tools give it: `C64 Hires bitmap`, `Art Studio :ocp:`.

## Versions and variants

One layout is known. Some files have one or seven unused bytes at the end.

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture |
| view64 | decodes the picture |
| RECOIL | decodes the picture: C64 hi-res files of 9,002 to 9,009 bytes |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeIph`
- [Wikipedia: OCP Art Studio](https://en.wikipedia.org/wiki/OCP_Art_Studio)
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03), an archived copy: the memory layout, for versions 1.0 and 1.1
- [GoDot: OCP Art Studio loader](https://www.godot64.de/german/l_ocp.htm): the parts of the file and its name on disk (in German)

## Samples

- [dexvert samples: artStudio](https://sembiance.com/fileFormatSamples/image/artStudio/)

## Original software

None recorded yet.

## Related formats

- [Advanced Art Studio](../a/advanced-art-studio.md): the later program, with a multicolour format

## Technical specification

| Offset | Memory | Content |
|---|---|---|
| 0 | | load address `00 20` |
| 2 | `$2000` | bitmap, 8,000 bytes |
| 8,002 | `$3F40` | colours, 1,000 bytes |
| 9,002 | `$4328` | not in all files; perhaps the colour of the border |

The picture has 320 × 200 pixels with one bit each. The bitmap is stored in squares of 8 × 8 pixels, 8 bytes each, row by row. Each square has one byte with two colours: the high half for the set bits, the low half for the clear ones.

Files have 9,002 or 9,009 bytes. On disk they take 36 blocks, and their names are filled up to 16 characters and end with `PIC`. Pictures from [Advanced Art Studio](../a/advanced-art-studio.md) end with `MPIC`.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia: OCP Art Studio](https://en.wikipedia.org/wiki/OCP_Art_Studio) (the Commodore 64 version; the first version, for the ZX Spectrum, is from 1985)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Art_Studio), CC0
- [dexvert: `src/format/image/artStudio.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/artStudio.js)
- [recoil: `recoil.fu` line 10710](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10710)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 33
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeIph`
- [Wikipedia: OCP Art Studio](https://en.wikipedia.org/wiki/OCP_Art_Studio)
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03)
- [GoDot: OCP Art Studio loader](https://www.godot64.de/german/l_ocp.htm)
