---
id: brains2-mask
name: "BRAINS2 mask"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["mask"]
mime_types: []
platforms: []
developers: ["University of Iowa"]
first_released: "<=2002"
date_basis: "sourced limit: the year of an article on the BRAINS2 toolbox"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples", "original software", "platform", "MIME type"]
---

# BRAINS2 mask

A mask for a 3D scan of the head: for every point it says only whether the point belongs to a marked region or not. It comes from the brain image program BRAINS2. A short text header is followed by an octree, which keeps large even areas very small.

## How to recognise it

Ending `.mask`. The file starts with the text `IPL_HEADER_BEGIN`, and a line `MASK_HEADER_BEGIN` follows a little later.

## Versions and variants

Older files give the direction of the scan as one word in `MASK_ACQ_PLANE`. Newer ones have nine numbers for the three axes instead.

## What opens it

| Program | What it does |
|---|---|
| [ITK](https://github.com/InsightSoftwareConsortium/ITK) | version 3.20.1 reads and writes it |
| [3D Slicer](https://slicer.readthedocs.io/en/latest/user_guide/data_loading_and_saving.html) | names it in its list of formats that it can read |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [itkBrains2MaskImageIO.cxx](https://github.com/InsightSoftwareConsortium/ITK/blob/389c62087f77cf116cf53039f4d667a544c824bc/Code/IO/itkBrains2MaskImageIO.cxx), reader and writer of ITK 3.20.1
- [itkBrains2HeaderBase.cxx](https://github.com/InsightSoftwareConsortium/ITK/blob/389c62087f77cf116cf53039f4d667a544c824bc/Code/IO/itkBrains2HeaderBase.cxx), how it takes the header apart
- [itkOctree.txx](https://github.com/InsightSoftwareConsortium/ITK/blob/389c62087f77cf116cf53039f4d667a544c824bc/Code/Common/itkOctree.txx), the octree

## Samples

None recorded yet.

## Original software

BRAINS2. Not found.

## Related formats

- [Analyze AVW](../a/analyze-avw.md) is another format for medical volumes, with whole voxels.

## Technical specification

### Text header

Lines of a key, a blank and a value. The reader takes the text word by word, so a value cannot hold a blank: ITK writes `_` instead.

| Keys, in the order that ITK writes them | Value |
|---|---|
| `IPL_HEADER_BEGIN` | no value |
| `PATIENT_ID:` `SCAN_ID:` `FILENAME:` `DATE:` `CREATOR:` `PROGRAM:` `MODULE:` `VERSION:` `NAME:` | text |
| `BYTE_ORDER:` | `BIG_ENDIAN` or `LITTLE_ENDIAN`; the reader takes anything but the second as big-endian |
| `MASK_HEADER_BEGIN` | no value |
| `MASK_NUM_DIMS:` | 3 |
| `MASK_X_SIZE:` `MASK_X_RESOLUTION:`, then the same for `Y` and `Z` | points, and distance between two points |
| `MASK_THRESHOLD:` `MASK_NAME:` | ITK writes 0 and -1 |
| `DIRX0:` to `DIRX2:`, `DIRY0:` to `DIRY2:`, `DIRZ0:` to `DIRZ2:` | direction of each axis |
| `ORIGIN0:` to `ORIGIN2:` | place of the first point |
| `MASK_HEADER_END`, `IPL_HEADER_END` | no value |

Old files have `MASK_ACQ_PLANE:` with `SAGITTAL`, `AXIAL` or `CORONAL` in place of the directions. ITK refuses a file with neither.

### Octree

The binary part starts right after the line end of `IPL_HEADER_END`. The byte order is the one in the header.

| Bytes | What |
|---|---|
| 4 | depth of the tree |
| 4 | width of the cube: the smallest power of 2 that holds the largest side |
| 4, 4, 4 | real size in x, y and z |
| 4 | the whole cube: 0 or 1 if it is all one value, 2 if it is divided |

If the cube is divided, the nodes follow. A node is a 16-bit number with two bits for each of its eight parts; part 0 has the lowest two bits.

| Two bits | Part |
|---|---|
| 0 | all outside the region |
| 1 | all inside the region |
| 2 | divided again: it has its own node |

In the number of a part, bit 0 is set for the upper half in x, bit 1 for y and bit 2 for z. After a node come the nodes of its divided parts, from part 0 to part 7, each one followed by everything below it before the next begins. Points of the cube that lie beyond the real size count as outside.

## Open questions and notes

- For a cube that is all one value, ITK's reader does the opposite of its writer: it fills the picture for 0 and leaves it empty for 1. For all other files 1 means inside. This looks like a mistake in the reader.
- ITK names the values "white" (0) and "black" (1) in one file, and the other way round in another.
- All of this comes from one program, ITK. No description by the makers of BRAINS2 was found.

## Sources

- Date: [Fully automated analysis using BRAINS: AutoWorkup](https://pmc.ncbi.nlm.nih.gov/articles/PMC3827877), which names an article of 2002 on the BRAINS2 toolbox. Its authors are at the University of Iowa
- [itkBrains2MaskImageIO.cxx](https://github.com/InsightSoftwareConsortium/ITK/blob/389c62087f77cf116cf53039f4d667a544c824bc/Code/IO/itkBrains2MaskImageIO.cxx)
- [itkBrains2HeaderBase.cxx](https://github.com/InsightSoftwareConsortium/ITK/blob/389c62087f77cf116cf53039f4d667a544c824bc/Code/IO/itkBrains2HeaderBase.cxx)
- [itkOctree.txx](https://github.com/InsightSoftwareConsortium/ITK/blob/389c62087f77cf116cf53039f4d667a544c824bc/Code/Common/itkOctree.txx)
