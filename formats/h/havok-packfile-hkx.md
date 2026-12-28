---
id: havok-packfile-hkx
name: "Havok packfile and tagfile (HKX)"
also_known_as: ["Havok packfile", "Havok tagfile", "HKX"]
kinds: ["animation", "3D model or scene"]
extensions: ["hkx"]
mime_types: []
platforms: ["Windows"]
developers: ["Havok"]
first_released: "<=2008"
date_basis: "sourced limit: the installer of Havok Content Tools 6.0.0 is dated 25 September 2008"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "documentation", "second reader"]
---

# Havok packfile and tagfile (HKX)

Skeletons, movements and shapes for the physics and animation programs of Havok, which many games use. The game Skyrim keeps its animations in such files. A file is a copy of the objects as they lie in memory, so it depends on the version of Havok and on the kind of computer.

## How to recognise it

- Packfile: `57 E0 E0 57 10 C0 C0 10`
- Tagfile: the four letters `TAG0` at offset 4. A variant has `TCM0` there

## Versions and variants

| Form | What it is |
|---|---|
| packfile | the older form: objects as in memory, with lists of the pointers to repair |
| tagfile | the newer form: a chain of tagged blocks |
| XML | the same objects as text |

The version of Havok stands in the packfile as text.

## What opens it

| Program | What it does |
|---|---|
| [HavokLib](https://github.com/PredatorCZ/HavokLib/blob/ef5d5c6f5ab8d7f32cb4e8983300b8db61e4dc6b/README.md) | reads packfiles of Havok 5.0.0 to 2017 and writes them as a trial; free, GPL-3.0. Its readme says that it does not load tagfiles, but its source has a loader for `TAG0` |
| [serde-hkx](https://github.com/SARDONYX-sard/serde-hkx/tree/d0e78e6f2cde44ba47df8200615cc9f50d620a3d) | turns `.hkx` into XML and back, for 32 and 64 bits; free, MIT or Apache-2.0 |
| [hkxcmd](https://github.com/figment/hkxcmd/tree/dc4c75bf44303d874cc2656f56f107527f79ac29) | turns files of Havok 2010.2.0 into XML or into the `.kf` of Gamebryo; free |
| [hkxparse](https://github.com/exyorha/hkxparse/tree/7328d2ca732bc418d995528068b937cba065e3af) | reads both forms, but a packfile only with a layout file that is not published; free, MIT |
| [HKX2Library](https://github.com/ret2end/HKX2Library/tree/5156f4f21fa04fad31ab39b07db83053941e09a5) | reads and writes the files of Skyrim Special Edition; free, MIT |

This comes from the tools' own source or documentation. No files have been opened to test it.

## Documentation

- HavokLib: [format_old.hpp](https://github.com/PredatorCZ/HavokLib/blob/ef5d5c6f5ab8d7f32cb4e8983300b8db61e4dc6b/source/format_old.hpp) for the packfile, [format_new.hpp](https://github.com/PredatorCZ/HavokLib/blob/ef5d5c6f5ab8d7f32cb4e8983300b8db61e4dc6b/source/format_new.hpp) for the tagfile
- serde-hkx: [a file taken apart byte by byte](https://github.com/SARDONYX-sard/serde-hkx/tree/d0e78e6f2cde44ba47df8200615cc9f50d620a3d/docs/handson_hex_dump/defaultmale)

## Samples

- [defaultmale.hkx](https://github.com/SARDONYX-sard/serde-hkx/blob/d0e78e6f2cde44ba47df8200615cc9f50d620a3d/docs/handson_hex_dump/defaultmale/defaultmale.hkx) and [defaultmale_x86.hkx](https://github.com/SARDONYX-sard/serde-hkx/blob/d0e78e6f2cde44ba47df8200615cc9f50d620a3d/docs/handson_hex_dump/defaultmale/defaultmale_x86.hkx), with the same content [as XML](https://github.com/SARDONYX-sard/serde-hkx/blob/d0e78e6f2cde44ba47df8200615cc9f50d620a3d/docs/handson_hex_dump/defaultmale/defaultmale_x86.xml)

## Original software

Havok Content Tools, the maker's exporters for 3ds Max and Maya:

- [6.0.0, 6.5.0 and 6.6.0](https://archive.org/details/version-6-20240920-t-081508-z-001) of 2008 and 2009
- [7.1.0](https://archive.org/details/Havok-Content-Tools-version-7) of December 2009
- [2010.2.0](https://archive.org/details/Havok-Content-Tools-2010)
- [2014.0.5 to 2014.1.1](https://archive.org/details/Havok-Content-Tools-2014)

None of them was opened for this page.

## Related formats

- [Havok Vision Engine model (MODEL)](../h/havok-vision-model.md): a model of the game engine Havok Vision, another format

## Technical specification

From HavokLib. The packfile has a header of 64 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | the first bytes above |
| 8 | 4 | user tag |
| 12 | 4 | version of the file |
| 16 | 1 | size of a pointer: 4 or 8 |
| 17 | 1 | 1 = low byte first |
| 18 | 2 | two switches for how the compiler packs classes |
| 20 | 4 | number of sections |
| 24 | 8 | section and offset of the content |
| 32 | 8 | section and offset of the class name of the content |
| 40 | 16 | version of Havok, as text |
| 56 | 4 | flags |
| 60 | 4 | two 2-byte numbers, for a list that newer versions add |

Each section has a header with its name (20 bytes) and seven 4-byte numbers: where its data begin, and then the places of the local, global and virtual repairs, of the exports and imports, and the end. A local repair joins a pointer to a place in the same section, a global one to a place in another. A virtual one says which class an object has.

A tagfile is made of blocks. Each begins with a 4-byte number, whose lower 24 bits are the size, and four letters.

## Open questions and notes

- Games also use other endings for these files, and some wrap them in a file of their own. That was not followed up.

## Sources

- Date: [Havok Content Tools 6](https://archive.org/details/version-6-20240920-t-081508-z-001), the list of files in the package
- [format_old.hpp](https://github.com/PredatorCZ/HavokLib/blob/ef5d5c6f5ab8d7f32cb4e8983300b8db61e4dc6b/source/format_old.hpp)
- [format_new.hpp](https://github.com/PredatorCZ/HavokLib/blob/ef5d5c6f5ab8d7f32cb4e8983300b8db61e4dc6b/source/format_new.hpp)
- [a file taken apart byte by byte](https://github.com/SARDONYX-sard/serde-hkx/tree/d0e78e6f2cde44ba47df8200615cc9f50d620a3d/docs/handson_hex_dump/defaultmale)
