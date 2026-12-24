---
id: substance-archive-sbsar
name: "Substance material (SBSAR, SBS)"
also_known_as: ["Substance Archive", "Substance 3D asset"]
kinds: ["texture"]
extensions: ["sbsar", "sbs"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["Allegorithmic", "Adobe"]
first_released: ""
date_basis: ""
registry_ids:
  just_solve: "Substance"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples", "original software"]
---

# Substance material (SBSAR, SBS)

A material that computes its own textures. The author builds a graph of image operations in Substance Designer and saves it as a project (`.sbs`, XML). Published as `.sbsar`, the graph is compiled, and a game engine or 3D program can only turn the knobs that the author left visible: it asks the Substance engine to compute the images at the size it needs. The maker was Allegorithmic; the programs now belong to Adobe.

## How to recognise it

- `.sbsar` is a [7-Zip archive](https://en.wikipedia.org/wiki/7z) and starts with `37 7A BC AF 27 1C`. It holds an XML file whose root element is `sbsdescription`.
- `.sbs` is an XML text.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Substance Designer and Player | Adobe (closed programs) |
| [Sublender](https://github.com/xVanTuring/sublender) | add-on for Blender; reads the list of controls itself and needs Adobe's command-line program for the images |
| Any program that unpacks 7-Zip files | shows the parts of an `.sbsar` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Substance](http://fileformats.archiveteam.org/wiki/Substance) at Just Solve: which ending belongs to which program.
- Adobe has documentation for users and for its toolkit. Its site doesn't let us in, so it was not opened for this page.
- No description of the compiled graph was found.

## Samples

None recorded yet.

## Original software

The programs are sold by Adobe as part of its Substance 3D collection.

## Related formats

- [Substance Painter project (SPP)](../s/substance-painter-spp.md): the project file of the painting program of the same family.

## Technical specification

### `.sbsar`

The archive has an XML file that describes the graphs, and the compiled graphs in a form of their own. The XML, as Sublender reads it:

| Element | Attributes and contents |
|---|---|
| `sbsdescription` | `asmuid`, a number for the compiled part; contains `graphs` |
| `graphs` | `count`; one `graph` for each material |
| `graph` | `pkgurl`, `label`, `category`, `description`, `hideInLibrary`; contains `inputs`, `outputs`, `sbspresets` |
| `input` | `uid`, `identifier`, `type`, `default`, `alteroutputs` (the outputs that change with it, separated by commas); contains `inputgui` |
| `inputgui` | `label`, `group`, `visibleif`, `widget`: `slider`, `color`, `togglebutton` or `combobox`, with an element for its limits, names or choices |
| `output` | `uid`, `identifier`; contains `outputgui` with a `label` and `channels`, which name the use, such as the base colour |
| `sbspreset` | `label`; `presetinput` elements with `identifier`, `uid`, `type`, `value` |

| `type` | Value |
|---|---|
| 0 to 3 | one to four floating-point numbers |
| 4 | whole number |
| 5 | image |
| 6 | text |
| 7 | font |
| 8 to 10 | two to four whole numbers |

Several numbers in one value are separated by commas. The input `$outputsize` holds the size of the images as powers of two: 11 stands for 2048. `$randomseed` starts the random numbers.

## Open questions and notes

- The compiled graph can't be turned back into the project with the tools seen.
- For the XML a single open reader was looked at. A second one, [open-sbsar](https://github.com/wtfmydarling/open-sbsar), was found by name and not studied.

## Sources

- [Sublender, sbsarlite.py](https://github.com/xVanTuring/sublender/blob/aea4ee5bd28dba8d0a664defeb4ea68856cf36f9/parser/sbsarlite.py)
- [sbsar-builder, packer.py](https://github.com/amb/sbsar-builder/blob/b23642b08544109071a8de8c9dea856510c52b89/packer.py)
- [Substance](http://fileformats.archiveteam.org/wiki/Substance)
