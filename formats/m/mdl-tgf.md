---
id: mdl-tgf
name: "MDL Transportable Graphics Format"
also_known_as: ["TGF"]
kinds: ["vector", "scientific or geospatial", "text or character art"]
extensions: ["tgf"]
mime_types: ["chemical/x-mdl-tgf"]
platforms: []
developers: ["MDL Information Systems"]
first_released: "<=1995"
date_basis: "ECTOC, an online conference of 1995, took it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "documentation", "software that opens it", "second reader"]
---

# MDL Transportable Graphics Format

Drawing of chemical structures and reactions as plain text, made for passing drawings from one chemistry program to another. It is the text form of the ISIS/Draw sketch.

## How to recognise it

Text whose first word is `$Version:`. In files from Windows an empty line can come before it. The next lines have words such as `$Totobjs:` and `$Obj:`.

## Versions and variants

Versions 3 and 4 were seen. They differ in how atoms are tied to their molecule, see below.

## What opens it

No program for current systems was found.

## Documentation

- [Example of version 4](https://github.com/partridgejiang/Kekule.js/blob/09cf6aae0f982354e88d76feeca71e9e8df698df/test/_chemFiles/MIME_Examples/example.tgf) in the test files of Kekule.js.
- [Examples of version 3](https://github.com/nsilicoMB/nsilicomb.github.io/blob/af295b0fb79b520af857c8e1a503bfde8c8f8bf2/dietchol/fats.tgf), drawings of fats and cholesterol on a teaching site.
- [Sketch.java](https://github.com/Actelion/openchemlib/blob/c792010101627bcc712226f2a90701dc72fe8602/src/main/java/com/actelion/research/util/Sketch.java), OpenChemLib's reader of the binary form. Its table of names has the same words.
- [Instructions for authors of the ECTOC conference](https://www.ch.ic.ac.uk/ectoc/ectoc_instructions.html), which name the format for structure drawings.

## Samples

- [Folder with five files](https://github.com/nsilicoMB/nsilicomb.github.io/tree/af295b0fb79b520af857c8e1a503bfde8c8f8bf2/dietchol).

## Original software

ISIS/Draw by MDL. ChemDraw Pro 3.5 could export it.

## Related formats

- [ISIS/Draw sketch](../i/isis-draw-skc.md), the binary form

## Technical specification

One item on each line: a word that starts with `$`, a colon, and the values. Texts stand in quotes. An empty line comes before each `$Obj:`.

Lengths are in tenths of a point.

### Head

| Word | |
|---|---|
| `$Version:` | 3 or 4 |
| `$Name:`, `$Comments:` | optional |
| `$Totobjs:` | number of objects |
| `$Pen_RGB2Color:`, `$Fill_RGB2Color:` | red, green, blue |
| `$Font:` | name, size in tenths of a point, style |

These hold for all objects until an object gives its own.

### Objects

`$Obj:` starts an object: `mol`, `atom`, `bond` or `text`.

| Word | |
|---|---|
| `$RxnAtch:` | in a molecule: its partners in a reaction, `-1 -1` for none |
| `$Atom_coords:` | x and y |
| `$Atom_symbol:`, `$Atom_type:` | symbol in quotes, number of the element. Without both the atom is carbon |
| `$Atom_number:` | number of the atom |
| `$Atom_dispflags:`, `$Atom_MarginWidth:`, `$Atom_hpos:` | how the symbol is shown |
| `$Bond_atoms:` | the two atoms, as numbers of objects |
| `$Bond_type:` | `double` and so on; without it a single bond |
| `$Bond_topo:` | `ring`, `arom` |
| `$Bond_stereo_type:` | `up` and so on |
| `$Pen_width:` | |
| `$Obj_coords:` | left, top, right, bottom |
| `$Transparent:` | not filled |
| `$MDLEdittext:` | two numbers, then the text as RTF |

### Atoms and molecules

In version 4 a molecule holds a drawing of its own: `$Begsketch:`, `$Totobjs:`, the atoms and bonds, `$Endsketch:`. The objects in it count from 0.

In version 3 all objects stand in one list. The molecule is an object too, and each atom names it with `$Parent:`. A bond gives the places of its atoms in this list, where the first object is 0.

Atoms and bonds are counted together, so the numbers in `$Bond_atoms:` are not those of `$Atom_number:`.

## Open questions and notes

- The layout was read from six files. Arrows and lines did not occur in them
- The [Trivial Graph Format](https://en.wikipedia.org/wiki/Trivial_Graph_Format) has the same ending and is something else: a list of nodes and edges

## Sources

- Export from ChemDraw, media type: [ECTOC instructions](https://www.ch.ic.ac.uk/ectoc/ectoc_instructions.html).
- [Example of version 4](https://github.com/partridgejiang/Kekule.js/blob/09cf6aae0f982354e88d76feeca71e9e8df698df/test/_chemFiles/MIME_Examples/example.tgf)
- [Examples of version 3](https://github.com/nsilicoMB/nsilicomb.github.io/blob/af295b0fb79b520af857c8e1a503bfde8c8f8bf2/dietchol/fats.tgf)
- [Sketch.java](https://github.com/Actelion/openchemlib/blob/c792010101627bcc712226f2a90701dc72fe8602/src/main/java/com/actelion/research/util/Sketch.java)
