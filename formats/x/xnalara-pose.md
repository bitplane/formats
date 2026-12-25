---
id: xnalara-pose
name: "XNALara pose"
also_known_as: ["XPS pose"]
kinds: ["3D model or scene"]
extensions: ["pose"]
mime_types: []
platforms: ["Windows"]
developers: ["XNAaraL"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software; open tool"
status: researched
needs: ["date", "samples"]
---

# XNALara pose

The pose of a figure in XNALara or XPS, as a small text file: one line for each bone. Poses can be passed on and used with other figures that have bones of the same names.

## How to recognise it

Plain text without a mark. Each line is the name of a bone, a colon and numbers with spaces between them.

## Versions and variants

| Kind | Line |
|---|---|
| oldest | three whole numbers, no name; there must be exactly as many lines as bones |
| XNALara | name and three or six numbers |
| XPS | name and nine numbers |

XNALara tells the first two apart by the colon in the first line.

## What opens it

| Program | What it does |
|---|---|
| [XNALara](https://svn.code.sf.net/p/xnalara/code/!svn/bc/12/XNALara/PoseImportExport.cs) (C#) | the program itself; reads and writes three or six numbers |
| [XNALaraMesh](https://github.com/johnzero7/XNALaraMesh/blob/8d01dadec08ccda9558c3faf292fc214dfcd8102/read_ascii_xps.py) (Python, for Blender) | reads up to nine numbers and writes poses |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PoseImportExport.cs](https://svn.code.sf.net/p/xnalara/code/!svn/bc/12/XNALara/PoseImportExport.cs): reader and writer of XNALara
- [read_ascii_xps.py](https://github.com/johnzero7/XNALaraMesh/blob/8d01dadec08ccda9558c3faf292fc214dfcd8102/read_ascii_xps.py) and [import_xnalara_pose.py](https://github.com/johnzero7/XNALaraMesh/blob/8d01dadec08ccda9558c3faf292fc214dfcd8102/import_xnalara_pose.py): reader of the add-on

## Samples

None recorded yet.

## Original software

XNALara, whose source is at [SourceForge](https://sourceforge.net/projects/xnalara/), and XPS.

## Related formats

- [XNALara model](../x/xnalara-mesh.md): the figures. Its settings can hold a pose in the same form.
- [XNALara scene](../x/xnalara-scene.md): a whole scene with poses.
- [BVH (Biovision Hierarchy)](../b/bvh-biovision-hierarchy.md): movement of a skeleton as text.

## Technical specification

```
head neck lower: 10 -5.5 0 0 0 0
```

| Numbers | Meaning |
|---|---|
| 1 to 3 | turn around the axes x, y and z in degrees |
| 4 to 6 | shift along x, y and z |
| 7 to 9 | scale along x, y and z; 1 if missing |

All values are changes from the pose in which the figure was made. XNALara skips a line with another count of numbers, and bones that the figure doesn't have. On saving it leaves out bones whose name begins with `unused`.

## Open questions and notes

- XNALara always uses a point in fractions, whatever the language of the computer.
- The add-on fills missing numbers with 1. For a line with only three numbers that would also move the bone by 1.

## Sources

- Date: no source
- [PoseImportExport.cs](https://svn.code.sf.net/p/xnalara/code/!svn/bc/12/XNALara/PoseImportExport.cs)
- [read_ascii_xps.py](https://github.com/johnzero7/XNALaraMesh/blob/8d01dadec08ccda9558c3faf292fc214dfcd8102/read_ascii_xps.py)
- [import_xnalara_pose.py](https://github.com/johnzero7/XNALaraMesh/blob/8d01dadec08ccda9558c3faf292fc214dfcd8102/import_xnalara_pose.py)
