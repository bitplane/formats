---
id: vtk-xml
name: "VTK XML files (VTI, VTP, VTU and others)"
also_known_as: ["VTI", "VTP", "VTR", "VTS", "VTU", "PVTI", "PVTP", "PVTR", "PVTS", "PVTU"]
kinds: ["scientific or geospatial", "3D model or scene"]
extensions: ["vti", "vtp", "vtr", "vts", "vtu", "pvti", "pvtp", "pvtr", "pvts", "pvtu"]
mime_types: []
platforms: ["Unix", "Linux", "Windows", "macOS"]
developers: ["Kitware"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples"]
---

# VTK XML files (VTI, VTP, VTU and others)

The XML file formats of the Visualization Toolkit (VTK). They hold the same kinds of data as the older [VTK legacy file](../v/vtk-legacy.md) files but can be packed, and split into pieces that several computers write and read at the same time. `.vti` is the one for pictures and blocks of voxels.

## How to recognise it

XML whose main element is `VTKFile`, with the kind of data in its `type` attribute.

## Versions and variants

| Ending | `type` | Content |
|---|---|---|
| `.vti` | `ImageData` | pictures and blocks of voxels with even spacing |
| `.vtr` | `RectilinearGrid` | a straight grid with uneven spacing |
| `.vts` | `StructuredGrid` | a curved grid |
| `.vtp` | `PolyData` | points, lines and surfaces |
| `.vtu` | `UnstructuredGrid` | a mesh of any cells |
| `.pvti`, `.pvtr`, `.pvts`, `.pvtp`, `.pvtu` | the same with a `P` in front | a list of files that together make one data set |

## What opens it

| Program | What it does |
|---|---|
| VTK | reads and writes all of them; ParaView and other programs are built on this library |
| meshio | a Python library, reads and writes `.vtu` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [VTK, "VTK XML File Format"](https://docs.vtk.org/en/latest/vtk_file_formats/vtkxml_file_format.html), also [as source text](https://github.com/Kitware/VTK/blob/4008e8f6c3d9257c953479ec0c75bf230eeb8750/Documentation/docs/vtk_file_formats/vtkxml_file_format.md): all elements, with examples
- [VTK, `vtkXMLDataParser.cxx`](https://github.com/Kitware/VTK/blob/4008e8f6c3d9257c953479ec0c75bf230eeb8750/IO/XMLParser/vtkXMLDataParser.cxx): the length in front of binary data and the packed blocks, which the documentation leaves out
- [meshio, `_vtu.py`](https://github.com/nschloe/meshio/blob/b2ee99842e119901349fdeee06b5bf61e01f450a/src/meshio/vtu/_vtu.py): a separate reader and writer for `.vtu`, with packed data

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [VTK legacy file](../v/vtk-legacy.md): the older format

## Technical specification

`VTKFile` has these attributes:

- **`type`**: see the table above
- **`version`**: such as `0.1`, `1.0` or `2.2`; a reader refuses a file only if the first number is higher than it knows
- **`byte_order`**: `LittleEndian` or `BigEndian`, for all binary data
- **`compressor`**: which packing is used, if any
- **`header_type`**: `UInt32` (used if it isn't there) or `UInt64`, the size of the length numbers

**Shape.** `ImageData` gives `WholeExtent` (first and last point number along x, y and z), `Origin` and `Spacing`. The other kinds have elements such as `Points`, `Coordinates`, `Verts`, `Lines`, `Polys` and `Cells`. The data is in one or more `Piece` elements, each with its own `Extent` or its own number of points and cells. Values are in `PointData` and `CellData`. In a `.pvti` or similar file every `Piece` has a `Source`, the name of another file.

**Numbers** are in `DataArray` elements, with `type` (`Int8` to `UInt64`, `Float32`, `Float64`), `Name` and `NumberOfComponents`. The `format` attribute says where the numbers are:

| `format` | Where |
|---|---|
| `ascii` | as text in the element |
| `binary` | in the element, in base64 |
| `appended` | in the `AppendedData` element at the end of the file, `offset` bytes after the `_` that starts it; `encoding` there is `base64` or `raw` |

A file with `raw` data may not be valid XML any more.

**Length in front of binary data**

- Not packed: one number, the length of the data in bytes, then the data.
- Packed: the number of blocks, the size of a block before packing, the size of the last block before packing if it is a shorter one (otherwise 0), and the packed size of every block. Then come the blocks, one after another.

With base64 these numbers are a base64 text of their own when the data is packed. The `compressor` is `vtkZLibDataCompressor`, `vtkLZ4DataCompressor` or `vtkLZMADataCompressor`. A block is a zlib stream, a bare LZ4 block without a frame, or an xz stream.

**Newer additions**: version 2.3 has the faces of polyhedra in four arrays, 2.4 can store values on the sides between cells, and in 2.5 two cells can share a stored face. The documentation warns that older readers open a file of version 2.5 without complaint and read shared faces wrongly.

## Open questions and notes

- The date of the first version isn't in the sources.

## Sources

- Date: no source
- [VTK, "VTK XML File Format"](https://docs.vtk.org/en/latest/vtk_file_formats/vtkxml_file_format.html)
- [as source text](https://github.com/Kitware/VTK/blob/4008e8f6c3d9257c953479ec0c75bf230eeb8750/Documentation/docs/vtk_file_formats/vtkxml_file_format.md)
- [VTK, `vtkXMLDataParser.cxx`](https://github.com/Kitware/VTK/blob/4008e8f6c3d9257c953479ec0c75bf230eeb8750/IO/XMLParser/vtkXMLDataParser.cxx)
- [meshio, `_vtu.py`](https://github.com/nschloe/meshio/blob/b2ee99842e119901349fdeee06b5bf61e01f450a/src/meshio/vtu/_vtu.py)
