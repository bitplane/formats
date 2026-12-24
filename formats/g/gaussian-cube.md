---
id: gaussian-cube
name: "Gaussian cube file"
also_known_as: ["Cube file"]
kinds: ["scientific or geospatial"]
extensions: ["cube", "cub"]
mime_types: []
platforms: []
developers: ["Gaussian"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "none known"
status: researched
needs: ["date", "platform", "samples", "official document", "software that opens it"]
---

# Gaussian cube file

A text file with the atoms of a molecule and a block of numbers around it, mostly the density of the electrons. Programs for chemistry draw surfaces and slices from it.

## How to recognise it

No signature. A text file with two lines for a title, then a line with a whole number and three numbers with decimals.

## Versions and variants

- The numbers can be separated by any spaces. The first programs wrote whole numbers 5 wide and floats 12 wide with 6 decimals

## What opens it

None known.

## Documentation

- Paul Bourke, [Gaussian Cube File Format](https://paulbourke.net/dataformats/cube/), with an example

## Samples



## Original software

- Gaussian

## Related formats



## Technical specification

| Line | Content |
| --- | --- |
| 1, 2 | title, any text |
| 3 | number of atoms, then x, y, z of the starting point of the block |
| 4 | number of cells along the first axis, then the vector of one step |
| 5 | the same for the second axis |
| 6 | the same for the third axis |
| next | a line for each atom: number of the element, charge, x, y, z |
| rest | the values |

- The axes needn't stand at right angles or run along x, y and z.
- If the number of cells is positive, the lengths are in Bohr, if negative in ångström.
- The values are given with the third axis running fastest, then the second, then the first. The usual files have 6 values in a line and begin a new line after each run of the third axis.

## Open questions and notes

- Some files have a negative number of atoms and an extra line behind the atoms, when they hold several orbitals. The description that was opened doesn't mention this.
- This rests on one description. No search for a reader was made.

## Sources

- Date: no source
- [Gaussian Cube File Format](https://paulbourke.net/dataformats/cube/)
