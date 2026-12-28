---
id: protein-data-bank-pdb
name: "Protein Data Bank format (PDB)"
also_known_as: ["PDB", "PDB format", "ENT"]
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["pdb", "ent"]
mime_types: []
platforms: []
developers: ["Protein Data Bank"]
first_released: "1972"
date_basis: "sourced: [Wikipedia](https://en.wikipedia.org/wiki/Protein_Data_Bank_(file_format)) gives the year of the invention"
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

# Protein Data Bank format (PDB)

The places of all atoms in a protein or another large molecule. The format is from the time of punched cards and was the standard of the Protein Data Bank for decades. The newer PDBx/mmCIF has replaced it there, but many programs still use it.

## How to recognise it

Text lines of 80 columns. The first six columns name the kind of line. Files of the data bank start with `HEADER`; others may start with `ATOM`, `REMARK` or `MODEL`.

## Versions and variants

| Version | Notes |
|---|---|
| 2.1 | draft of October 1996 |
| 2.3 | used from 1998 to July 2007 |
| 3.0 to 3.2 | new names for atoms and other corrections, from 2007 on |
| 3.3 | the last one, November 2012 |

## What opens it

| Program | What it does |
|---|---|
| Raster3D | its helper programs turn the molecule into a scene for its renderer |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [wwPDB: format version 3.3, introduction](https://www.wwpdb.org/documentation/file-format-content/format33/sect1.html)
- [wwPDB: format version 3.3, coordinates](https://www.wwpdb.org/documentation/file-format-content/format33/sect9.html)
- [wwPDB: format version 3.3, connections](https://www.wwpdb.org/documentation/file-format-content/format33/sect10.html)
- [Protein Data Bank: contents guide, version 2.1, on Paul Bourke's site](https://paulbourke.net/dataformats/pdb/)
- [Wikipedia: Protein Data Bank (file format)](https://en.wikipedia.org/wiki/Protein_Data_Bank_(file_format))

## Samples

The [Protein Data Bank](https://www.rcsb.org/) is the collection for which the format was made.

## Original software

- [Protein Data Bank](https://www.rcsb.org/): the collection itself; it offers every entry in this format that fits it
- [PyMOL for Arch Linux](https://archive.org/details/archlinux_pkg_pymol): a program that shows the files, packages of many versions

The format was made for a collection, not for one program.

## Related formats

- [Raster3D scene](../r/raster3d-scene.md): pictures of molecules
- [Gaussian cube file](../g/gaussian-cube.md): values in the space around a molecule

## Technical specification

An atom has one line. `ATOM` is for the parts of a protein or nucleic acid, `HETATM` for all others, such as water:

| Columns | Contents |
|---|---|
| 1-6 | `ATOM` or `HETATM` |
| 7-11 | number of the atom |
| 13-16 | name of the atom |
| 17 | letter for one of several possible places |
| 18-20 | name of the building block, for example `ALA` |
| 22 | letter of the chain |
| 23-26 | number of the building block in the chain |
| 27 | letter for a block that was put in later |
| 31-38, 39-46, 47-54 | x, y, z in ångström, with 3 digits after the point |
| 55-60 | how often the atom is at this place, 1.00 for always |
| 61-66 | how much it moves (temperature factor) |
| 77-78 | the chemical element |
| 79-80 | the electric charge |

Other lines that matter for a picture:

- `TER` ends a chain
- `MODEL` and `ENDMDL` enclose one of several versions of the molecule
- `CONECT` names an atom (columns 7-11) and up to four atoms that it is bound to (12-16, 17-21, 22-26, 27-31)

The usual bonds in proteins are not stored; a program has to know them.

## Open questions and notes

The number of an atom has only five columns, so the format has no room for more than 99,999 atoms.

Palm computers and other programs use the ending `.pdb` for something else.

## Sources

- [wwPDB: format version 3.3, introduction](https://www.wwpdb.org/documentation/file-format-content/format33/sect1.html)
- [wwPDB: format version 3.3, coordinates](https://www.wwpdb.org/documentation/file-format-content/format33/sect9.html)
- [wwPDB: format version 3.3, connections](https://www.wwpdb.org/documentation/file-format-content/format33/sect10.html)
- [Protein Data Bank: contents guide, version 2.1, on Paul Bourke's site](https://paulbourke.net/dataformats/pdb/)
- [Wikipedia: Protein Data Bank (file format)](https://en.wikipedia.org/wiki/Protein_Data_Bank_(file_format))
