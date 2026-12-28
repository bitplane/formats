---
id: gaussian-cube
name: "Gaussian cube file"
also_known_as: ["Cube file"]
kinds: ["scientific or geospatial"]
extensions: ["cube", "cub"]
mime_types: []
platforms: ["Unix", "Linux", "macOS", "Windows"]
developers: ["Gaussian"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Gaussian cube file

A text file with the atoms of a molecule and a block of numbers around it, mostly the density of the electrons. Programs for chemistry draw surfaces and slices from it.

## How to recognise it

No signature. A text file with two lines for a title, then a line with a whole number and three numbers with decimals.

## Versions and variants

- Density or potential: one value for each point
- Density with its gradient: four values for each point
- Orbitals: one value for each orbital at each point, and a negative number of atoms
- Gaussian can leave out the lines before the values
- The numbers can be separated by any spaces. The first programs wrote whole numbers 5 wide and floats 12 wide with 6 decimals

## What opens it

| Program | What it does |
|---|---|
| [Open Babel](https://openbabel.org/) | reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Gaussian, [cubegen](https://gaussian.com/cubegen/): the program that writes these files, with a section on the format
- h5cube, [Gaussian CUBE File Format](https://h5cube-spec.readthedocs.io/en/latest/cubeformat.html): detailed description by others
- Paul Bourke, [Gaussian Cube File Format](https://paulbourke.net/dataformats/cube/), with an example
- Open Babel, [`gausscubeformat.cpp`](https://github.com/openbabel/openbabel/blob/9be528bcdb31a219637ae3d1699170a8aaa5be6d/src/formats/gausscubeformat.cpp): reader and writer

## Samples

None recorded yet.

## Original software

- Gaussian. The maker's [page of Gaussian 16](https://gaussian.com/gaussian16/) names Unix, Linux, macOS and Windows

## Related formats

None recorded yet.

## Technical specification

| Line | Content |
| --- | --- |
| 1, 2 | title, any text |
| 3 | number of atoms, then x, y, z of the starting point of the block. The number of values for each point can follow, 1 if missing |
| 4 | number of cells along the first axis, then the vector of one step |
| 5 | the same for the second axis |
| 6 | the same for the third axis |
| next | a line for each atom: number of the element, charge, x, y, z |
| next | only with a negative number of atoms: how many orbitals, then their numbers, 10 in a line |
| rest | the values |

- The axes needn't stand at right angles or run along x, y and z.
- Gaussian writes all lengths in Bohr. About a negative number of cells the sources disagree, see below.
- If there are several values for a point, they stand together, before those of the next point.
- The values are given with the third axis running fastest, then the second, then the first. The usual files have 6 values in a line and begin a new line after each run of the third axis.

## Open questions and notes

- Paul Bourke writes that a positive number of cells means Bohr and a negative one ångström. In the document by Gaussian the sign has a meaning only in the input for cubegen, and there it is the other way round: a negative first number means Bohr. Its output is always in Bohr. The description of h5cube also has all lengths in Bohr.
- Open Babel reads the starting point, the steps and the places of the atoms always as Bohr, whatever the sign. The sign only sets the unit that it notes with the grid: Bohr for a negative number, ångström for a positive one. It writes Bohr with positive numbers.

## Sources

- Date: no source
- [Gaussian Cube File Format](https://paulbourke.net/dataformats/cube/)
- [cubegen](https://gaussian.com/cubegen/)
- [Gaussian CUBE File Format](https://h5cube-spec.readthedocs.io/en/latest/cubeformat.html)
- [`gausscubeformat.cpp`](https://github.com/openbabel/openbabel/blob/9be528bcdb31a219637ae3d1699170a8aaa5be6d/src/formats/gausscubeformat.cpp)
- Platforms: [Gaussian 16](https://gaussian.com/gaussian16/)
