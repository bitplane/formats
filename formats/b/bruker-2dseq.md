---
id: bruker-2dseq
name: "Bruker ParaVision 2dseq"
also_known_as: ["2dseq", "Bruker ParaVision image"]
kinds: ["scientific or geospatial"]
extensions: []
mime_types: []
platforms: []
developers: ["Bruker"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library; open tool"
status: researched
needs: ["first release date", "maker's documentation", "layout of files older than the visu_pars file"]
---

# Bruker ParaVision 2dseq

Reconstructed pictures of Bruker's magnetic resonance scanners, as the ParaVision software keeps them. The file is always called `2dseq`, without an ending, and holds nothing but pixel values. Everything that is needed to read it stands in text files in the same folder.

## How to recognise it

- The name is `2dseq`. It normally lies in a folder such as `pdata/1` below the folder of one measurement.
- There is no signature. A reader has to find the text file `visu_pars` (or in older data `reco`) next to it.

## Versions and variants

ITK's reader works only with a `visu_pars` file. The older Python script brukerMRI takes the size from the `reco` file and treats all pixels as 16-bit numbers. The notes of Bru2Nii say that the layout has changed between versions of the software and is poorly documented.

## What opens it

| Program | What it does |
|---|---|
| [ITK](https://github.com/InsightSoftwareConsortium/ITK/blob/f7ef01e261e5766a856065d33755658ec506b10c/Modules/IO/Bruker/src/itkBruker2dseqImageIO.cxx) (C++ library) | Reads 2dseq with visu_pars into a volume with up to four dimensions. |
| [brukerMRI](https://github.com/jdoepfert/brukerMRI/blob/eb6f66bd8b9cb1305f0cbac6bfb1f993b0160063/BrukerMRI.py) (Python) | Reads 2dseq and the raw measurements, for two kinds of scans. |
| [Bru2Nii](https://github.com/neurolabusc/Bru2Nii/blob/e13067e1cb35236caca1567329646fb968233b56/README.md) (Pascal) | Converts 2dseq to NIfTI. Only its notes were read for this page. |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ITK's reader](https://github.com/InsightSoftwareConsortium/ITK/blob/f7ef01e261e5766a856065d33755658ec506b10c/Modules/IO/Bruker/src/itkBruker2dseqImageIO.cxx) names the parameters it uses and how it combines them.
- [Notes of Bru2Nii](https://github.com/neurolabusc/Bru2Nii/blob/e13067e1cb35236caca1567329646fb968233b56/README.md) on the versions and pitfalls.
- [BrukerMRI.py](https://github.com/jdoepfert/brukerMRI/blob/eb6f66bd8b9cb1305f0cbac6bfb1f993b0160063/BrukerMRI.py).

## Samples

None recorded yet.

## Original software

Bruker ParaVision.

## Related formats

- [Bruker SFRM](../b/bruker-sfrm.md) and [Bruker composite file](../b/bruker-bcf.md) are formats of other Bruker instruments.

## Technical specification

**Pixels.** The file starts with the first pixel. Pixels of a row follow each other, then rows. A frame is a line, a picture or a volume; frames follow each other. When a frame is one picture, `VisuFGOrderDesc` tells which group of frames changes first: often all echoes or maps of one slice come before the next slice. The number of pixels is the product of `VisuCoreSize` and `VisuCoreFrameCount`.

**Text files.** `visu_pars` and its relatives are in the style of JCAMP-DX:

- `##$Name=value` sets a parameter. Values can go on over several lines, up to the next line that starts with `##` or `$$`.
- `$$` starts a comment.
- `( 3, 9 )` after the equals sign gives the size of a list; the values follow on the next lines.
- `<text>` is a string.
- `@5*(0)` stands for five times the value 0. ITK's source ties this to ParaVision 360.
- `##END=` closes the file.

**Parameters that describe the pixels**

| Name | Meaning |
|---|---|
| `VisuCoreWordType` | `_8BIT_UNSGN_INT`, `_8BIT_SGN_INT`, `_16BIT_SGN_INT`, `_32BIT_SGN_INT` or `_32BIT_FLOAT` |
| `VisuCoreByteOrder` | `littleEndian` or `bigEndian` |
| `VisuCoreDim` | Number of dimensions in one frame, 1 to 3 |
| `VisuCoreSize` | Number of pixels in each of them |
| `VisuCoreFrameCount` | Number of frames |
| `VisuCoreDataSlope`, `VisuCoreDataOffs` | True value = stored value × slope + offset. Each has one value for all frames or one for every frame |
| `VisuCoreExtent` | Size of the frame in millimetres |
| `VisuCoreFrameThickness` | Thickness of a slice, without the gap to the next one |
| `VisuCorePosition` | Place of the frame, three numbers each. ITK takes it as the outer corner of the first pixel and moves by half a pixel |
| `VisuCoreOrientation` | 3×3 matrix for each frame |
| `VisuCoreDiskSliceOrder` | Tells whether the slices are stored in reverse order |
| `VisuFGOrderDesc` | Groups of frames, such as `<FG_SLICE>` for slices, in the order in which they are stored |

## Open questions and notes

- brukerMRI turns every picture by 90 degrees after reading. That is a choice of the script; ITK keeps the stored order and uses the matrix.
- The other readers known by name, bruker2nifti and BrkRaw, were not opened.

## Sources

- Date: no source
- [ITK's reader](https://github.com/InsightSoftwareConsortium/ITK/blob/f7ef01e261e5766a856065d33755658ec506b10c/Modules/IO/Bruker/src/itkBruker2dseqImageIO.cxx)
- [Notes of Bru2Nii](https://github.com/neurolabusc/Bru2Nii/blob/e13067e1cb35236caca1567329646fb968233b56/README.md)
- [BrukerMRI.py](https://github.com/jdoepfert/brukerMRI/blob/eb6f66bd8b9cb1305f0cbac6bfb1f993b0160063/BrukerMRI.py)
