---
id: acclaim-asf-amc
name: "Acclaim skeleton and motion (ASF, AMC)"
also_known_as: ["ASF", "AMC", "Acclaim Skeleton File", "Acclaim Motion Capture data"]
kinds: ["animation", "3D model or scene"]
extensions: ["asf", "amc"]
mime_types: []
platforms: []
developers: ["Acclaim Entertainment"]
first_released: "<=1998"
date_basis: "sourced limit: an article in Game Developer, January 1998, describes it"
registry_ids:
  just_solve: "Acclaim_ASF/AMC"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "platform"]
---

# Acclaim skeleton and motion (ASF, AMC)

Two text files for motion capture. The ASF file holds a skeleton: the bones, their lengths and directions, and the pose at rest. The AMC file holds a motion for this skeleton, frame by frame. They are kept apart because one skeleton serves for many motions. The game company Acclaim made them for its own work with optical motion capture and later gave the description to the public. Oxford Metrics, the maker of the Vicon system, took them over as an output format of its software.

## How to recognise it

- **ASF:** a text file in which each section begins with a word after a colon, such as `:version`, `:units`, `:root`, `:bonedata` and `:hierarchy`.
- **AMC:** a text file with lines such as `:DEGREES` at the top, then blocks that begin with a line holding only a number, the number of the frame.
- Neither has a fixed signature. The ending `.asf` is also used for [Advanced Systems Format](https://en.wikipedia.org/wiki/Advanced_Systems_Format), the binary container of Windows Media.

## Versions and variants

The description is for version 1.10. No other version was seen.

## What opens it

| Program | What it does |
|---|---|
| [mocap](https://github.com/gsimchoni/mocap) | reads both files in R |
| [amc2bvh](https://github.com/sxaxmz/amc2bvh) | converter to BVH; only its project page was read |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Acclaim ASF/AMC](http://research.cs.wisc.edu/graphics/Courses/cs-838-1999/Jeff/ASF-AMC.html), a description from a course of 1999 at the University of Wisconsin. It also explains how to compute the pose.
- [readASF.R](https://github.com/gsimchoni/mocap/blob/afc152978d894fa6c5be6f1216be09154155c05b/R/readASF.R), [readAMC.R](https://github.com/gsimchoni/mocap/blob/afc152978d894fa6c5be6f1216be09154155c05b/R/readAMC.R) and [utils.R](https://github.com/gsimchoni/mocap/blob/afc152978d894fa6c5be6f1216be09154155c05b/R/utils.R) in the R package mocap: a reader.
- [Game Developer, January 1998](https://archive.org/details/GDM_January_1998): an article on motion capture with a short description and parts of an ASF and an AMC file

## Samples

The [motion capture database of Carnegie Mellon University](http://mocap.cs.cmu.edu/) offers files; the R reader was made for them. Its server did not answer when this page was written.

## Original software

None recorded yet.

## Related formats

- [BVH (Biovision Hierarchy)](../b/bvh-biovision-hierarchy.md): skeleton and motion in one file.

## Technical specification

### ASF: the skeleton

| Section | Contents |
|---|---|
| `:version` | version of the format, 1.10 in the description |
| `:name` | name of the skeleton |
| `:units` | units and defaults: for `mass`, `length` and `angle`, such as `deg` for degrees |
| `:documentation` | free text that programs should keep |
| `:root` | the root of the skeleton, see below |
| `:bonedata` | one block for each bone |
| `:hierarchy` | which bones hang on which |

The root has these entries:

- `axis`: the order of rotation of the root, such as `XYZ`.
- `order`: the channels of movement of the root, in the order in which the AMC file gives them. The R reader expects three numbers for the position and then three angles.
- `position` and `orientation`: three numbers each, the start position and rotation. They are mostly zero.

A bone stands between `begin` and `end`, both without a colon:

| Entry | Meaning |
|---|---|
| `id` | number of the bone; not needed, since the name is used everywhere else |
| `name` | its name, which must be unique |
| `direction` | x, y, z of the direction from the start of the bone to its end |
| `length` | its length |
| `axis` | three angles and the order of rotation, such as `XYZ`: the bone's own axes |
| `dof` | the channels in the AMC file and their order, such as `rx ry rz`; rotations, and at times the length. Without this entry the bone has no motion data |
| `limits` | for each channel the least and greatest value in round brackets; only a help for editors |

There are no gaps in a skeleton. A child always begins where its parent ends, so extra bones are put in to bridge a distance. There is only one root.

The section `:hierarchy` lies between `begin` and `end`. Each line names a parent and then its children.

### AMC: the motion

After the lines at the top, each frame begins with its number alone on a line. Then follows one line for each bone that moves: the name of the bone and its numbers, in the order given by `order` for the root and by `dof` for the others.

### Computing the pose

For each bone, with row vectors, so that the leftmost matrix acts first:

- C is the rotation made from `axis` (for the root from `orientation`), in the given order. For `XYZ` the rotation about x comes first.
- B is the shift by direction × length of the **parent**; for the root it is `position`.
- M is the rotation made from the numbers of the frame, in the order of `dof`.
- The local matrix is C⁻¹ · M · C · B. Multiply on the right by the matrices of the parent, its parent and so on.

The R reader gives the same result in another way: it leaves out B and adds the turned bone vector to the position of the parent.

## Open questions and notes

- **Units of length.** The R reader turns a value into centimetres by value × 2.54 ÷ `length` of the section `:units`. So it takes the files to be in inches after the division. The description says nothing about this.
- The R reader has the bone names and the numbers of channels of one common skeleton built in for AMC files. It doesn't read any motion.
- No text by Acclaim itself was found.

## Sources

- Date: [Game Developer, January 1998](https://archive.org/details/GDM_January_1998)
- [Just Solve the File Format Problem: Acclaim ASF/AMC](http://fileformats.archiveteam.org/wiki/Acclaim_ASF/AMC)
- [Acclaim ASF/AMC](http://research.cs.wisc.edu/graphics/Courses/cs-838-1999/Jeff/ASF-AMC.html)
- [readASF.R](https://github.com/gsimchoni/mocap/blob/afc152978d894fa6c5be6f1216be09154155c05b/R/readASF.R)
- [readAMC.R](https://github.com/gsimchoni/mocap/blob/afc152978d894fa6c5be6f1216be09154155c05b/R/readAMC.R)
- [utils.R](https://github.com/gsimchoni/mocap/blob/afc152978d894fa6c5be6f1216be09154155c05b/R/utils.R)
