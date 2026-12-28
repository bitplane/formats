---
id: lightscape-lsb
name: "Lightscape LSB"
also_known_as: ["LSB"]
kinds: ["3D model or scene"]
extensions: ["lsb"]
mime_types: []
platforms: ["Unix"]
developers: ["Lightscape Graphics Software"]
first_released: "<=1993"
date_basis: "sourced limit: the year in the copyright notice of the reader that the company wrote"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software", "specification", "date"]
---

# Lightscape LSB

A finished scene of Lightscape, a program that computed how light spreads in a room by the radiosity method. Every surface is cut into small patches, and each corner has the colour that the light gives it. A viewer can therefore walk through the scene without any light sources. A later format with the ending `.ls` took its place.

## How to recognise it

The first line is a text that serves as a signature. The reader that was opened compares it with a text defined in a file that is not public with it, so the text itself is not known here. More lines of text may follow; the binary part begins after a line that starts with a fixed character.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| IRIS Performer | had a loader for the files, written by Lightscape Graphics Software; its source is public, but one of its two files is missing in the copy |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [LSB file reader](https://pastebin.com/AWWujE77): the source of the loader for IRIS Performer
- [LSB, at Just Solve the File Format Problem](http://fileformats.archiveteam.org/wiki/LSB): what the format was for
- [IRIS Performer Programmer's Guide](https://archive.org/details/manualzilla-id-5665691) (1995), chapter 9: the parts of the file in words

## Samples

None recorded yet.

## Original software

- [Lightscape Visualization System 1.0](https://archive.org/details/lightscape_vs) for Silicon Graphics computers, with files of June 1994, taken from the disc [Hot Mix 8](https://archive.org/details/hot-mix-8). Its list of files has no `.lsb`
- [IRIS Performer 2.2](https://archive.org/details/iris-performer-2-2) (1997) by Silicon Graphics, the library that the public loader was written for. The programming guide of 1995 lists the loader among those that come with it

None of them was opened for this page.

## Related formats

- [Lightscape animation (LA)](../l/lightscape-animation.md) belongs to the same program.

## Technical specification

The numbers are big-endian: the loader turns them round when it runs on a PC. The file has these parts, one after another: the lines of the signature, the header, the names of the materials, of the layers and of the textures (one line of text each), and then the clusters.

**Header.** The loader names these fields: version and flags (16 bits each), then the numbers of clusters, top nodes, nodes, top corners, corners, materials, layers and textures (32 bits each).

**Cluster.** A cluster is one flat surface. Its fields: flags (16 bits), a number that is not used (16 bits), the plane as four floats, the numbers of its material, layer and texture (32 bits each, counted from 1; 0 means none), and then the numbers of top nodes, nodes, top corners and corners. One flag says that these last four have 32 bits and not 16; another says that the surface has a texture.

After that come the data of the cluster:

1. The corners that are not top corners, each with a colour only (three floats). Their positions are not stored: such a corner lies halfway between two others.
2. The top corners: position (three floats), colour (three floats) and, on a surface with a texture, u and v (two floats).
3. The trees of patches, one for each top node.

**Tree.** A node begins with one letter. `i` is a node with four smaller nodes, which follow directly. `l` is a leaf with eight 16-bit numbers: four corners, and four corners in the middle of the edges. They count from 1. A 0 as the fourth corner makes a triangle; a 0 for the middle of an edge means that the edge is not cut. Where a neighbour is cut finer, the loader uses these middles to split the leaf, so that there are no gaps.

## Open questions and notes

- The order of the fields in the header and the cluster is that in which the loader turns them round. The file with the structures, `pflsb.h`, was not found, so gaps between the fields are possible.
- The part of the loader for leaves with large numbers does not work as it stands: it reads 16-bit numbers and then uses others that were never filled.
- No second reader was found; the search was short.

## Sources

- [LSB file reader](https://pastebin.com/AWWujE77)
- [LSB, at Just Solve the File Format Problem](http://fileformats.archiveteam.org/wiki/LSB)
- [Lightscape Visualization System 1.0](https://archive.org/details/lightscape_vs): the platform
- [IRIS Performer Programmer's Guide](https://archive.org/details/manualzilla-id-5665691)
