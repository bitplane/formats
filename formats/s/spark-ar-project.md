---
id: spark-ar-project
name: "Spark AR project"
also_known_as: ["Meta Spark project", "arproj", "arprojpkg", "arexport"]
kinds: ["3D model or scene"]
extensions: ["arproj", "arprojpkg", "arexport", "arp"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["Meta"]
first_released: "<=2019"
date_basis: "sourced limit: the program was launched in 2019, [UploadVR](https://uploadvr.com/meta-killing-spark-ar-platform)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Spark AR project

With Spark AR Studio, later Meta Spark, people made effects for the camera of Instagram, Facebook and Messenger: masks, objects in the room, colour changes. The project joins models, textures, patches and scripts. Meta switched the program off on 14 January 2025, so the files can no longer be opened by their own program.

## How to recognise it

`.arproj` and `.arexport` files are ZIP archives and start with `50 4B`. A project has `main.json` at the top of the archive, an exported effect has `export.json`.

## Versions and variants

| Ending | Use |
|---|---|
| `.arproj` | the project, with the folders of scripts and other material beside it |
| `.arprojpkg` | a bundle of the whole project, to pass on to somebody else |
| `.arexport` | the finished effect, for publishing; less than 40 MB |
| `.arp` | a single patch, to use again in another project |

## What opens it

| Program | What it does |
|---|---|
| Spark AR Studio, Meta Spark Studio | the maker's program, switched off |
| sparkar-bundler | reads the project's JSON to list its scripts |
| SparkARVersioner | changes the version of the program that is noted in the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Spark AR certification cheat sheet](https://dev.to/heymarkkop/sparkar-certification-cheat-sheet-d48), what the three endings are for
- [index.ts](https://github.com/pofulu/sparkar-bundler/blob/ec6b6af78a24f66bc444032955123b25b1b3ca70/src/sparkar-parser/index.ts) and [README](https://github.com/pofulu/sparkar-bundler/blob/ec6b6af78a24f66bc444032955123b25b1b3ca70/README.md) of sparkar-bundler
- [Versioner.java](https://github.com/juanmv94/Spark-AR/blob/3064aaaa132278ad1faa043d64e885fbbbbc4336/util/SparkARVersioner/src/sparkARVersioner/Versioner.java) of SparkARVersioner

## Samples

None recorded yet.

## Original software

- [Spark AR Studio 187](https://archive.org/details/spark-arstudio-v-187), Windows
- [Meta Spark Studio 159](https://archive.org/details/spark-arstudio-v-159), Windows, 2023

## Related formats

None known.

## Technical specification

| File | Entry in the archive | What the readers use |
|---|---|---|
| `.arproj` | `main.json` | `"version"` with the numbers `patch`, `prod` and `dev` |
| `.arexport` | `export.json` | `"projectFileVersion"` with the same kind of numbers |

Both are ordinary JSON text. The scripts of a project (`.js` and `.ts`) are not in the archive but in the folder `scripts` next to it, together with `tsconfig.json`.

The rest of the JSON, with the scene itself, is not described in the sources opened for this page.

## Open questions and notes

- The two readers only touch small parts of the files. No description of the scene, of `.arprojpkg` or of the packed models was found; GitHub was searched for programs that unpack them.

## Sources

- [Spark AR certification cheat sheet](https://dev.to/heymarkkop/sparkar-certification-cheat-sheet-d48)
- [index.ts](https://github.com/pofulu/sparkar-bundler/blob/ec6b6af78a24f66bc444032955123b25b1b3ca70/src/sparkar-parser/index.ts)
- [README](https://github.com/pofulu/sparkar-bundler/blob/ec6b6af78a24f66bc444032955123b25b1b3ca70/README.md)
- [Versioner.java](https://github.com/juanmv94/Spark-AR/blob/3064aaaa132278ad1faa043d64e885fbbbbc4336/util/SparkARVersioner/src/sparkARVersioner/Versioner.java)
