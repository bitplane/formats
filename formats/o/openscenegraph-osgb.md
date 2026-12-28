---
id: openscenegraph-osgb
name: "OpenSceneGraph native formats (OSGB, OSGT, OSGX)"
also_known_as: ["OSGB", "OSGT", "OSGX", "OSG2"]
kinds: ["3D model or scene"]
extensions: ["osgb", "osgt", "osgx", "osg2"]
mime_types: []
platforms: ["Windows", "Linux", "macOS"]
developers: ["OpenSceneGraph project"]
first_released: ""
date_basis: ""
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# OpenSceneGraph native formats (OSGB, OSGT, OSGX)

The present formats of OpenSceneGraph, a free library for simulators, virtual reality and maps in 3D. The same scene can be written in three ways: binary (OSGB), text (OSGT) and XML (OSGX). Two of the readers below exist for city models that were made from aerial photographs and cut into many tiles.

## How to recognise it

- **OSGB:** the bytes `A1 0E 91 6C 45 45 FB 1A` if written on a PC. With the other byte order each group of four is turned round.
- **OSGT:** the text `#Ascii` followed by the kind of content, such as `Scene`.
- **OSGX:** begins with `<?xml`.

## Versions and variants

The older formats of the library are IVE (binary) and OSG (text). A file has a version number that rises with the library. From version 149 on, sizes of blocks have 64 bits.

## What opens it

| Program | What it does |
|---|---|
| OpenSceneGraph | the library reads and writes all three; `osgconv` converts them, `osgviewer` shows them |
| go-osg | a library in Go that reads and writes the binary and the text form |
| SClass | a collection of libraries in C++ whose parser reads part of the binary form |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ReaderWriterOSG2.cpp](https://github.com/openscenegraph/OpenSceneGraph/blob/8cead3e3340e521726127e1c7aa802c1a37b6214/src/osgPlugins/osg/ReaderWriterOSG2.cpp), [BinaryStreamOperator.h](https://github.com/openscenegraph/OpenSceneGraph/blob/8cead3e3340e521726127e1c7aa802c1a37b6214/src/osgPlugins/osg/BinaryStreamOperator.h), [AsciiStreamOperator.h](https://github.com/openscenegraph/OpenSceneGraph/blob/8cead3e3340e521726127e1c7aa802c1a37b6214/src/osgPlugins/osg/AsciiStreamOperator.h), [InputStream.cpp](https://github.com/openscenegraph/OpenSceneGraph/blob/8cead3e3340e521726127e1c7aa802c1a37b6214/src/osgDB/InputStream.cpp) and [DataTypes](https://github.com/openscenegraph/OpenSceneGraph/blob/8cead3e3340e521726127e1c7aa802c1a37b6214/include/osgDB/DataTypes): the source of the library
- [OSGBParser.cpp](https://github.com/sswroom/SClass/blob/518911f51c51104e84181e6184b7676d4d8a089e/src/Parser/FileParser/OSGBParser.cpp) of SClass: a second reader, for tiles with textured meshes
- [README](https://github.com/flywave/go-osg/blob/7a8e5b70dc5b4ac6ced27c6d3f1b723d8f5d5caf/README.md) of go-osg, in Chinese: the head of the file and what changed in which version
- [OpenSceneGraph, at Just Solve the File Format Problem](http://fileformats.archiveteam.org/wiki/OpenSceneGraph): the four formats of the library

## Samples

- [OpenSceneGraph-Data](https://github.com/openscenegraph/OpenSceneGraph-Data/tree/6ac81babef49afffc1307cac130d796f56e14ba5): files in the text form, such as [`cow.osgt`](https://github.com/openscenegraph/OpenSceneGraph-Data/blob/6ac81babef49afffc1307cac130d796f56e14ba5/cow.osgt) and [`axes.osgt`](https://github.com/openscenegraph/OpenSceneGraph-Data/blob/6ac81babef49afffc1307cac130d796f56e14ba5/axes.osgt)

## Original software

- [OpenSceneGraph 3.6.5](https://archive.org/details/openscenegraph-3.6.5): the source, January 2020
- [OpenSceneGraph for Arch Linux](https://archive.org/details/archlinux_pkg_openscenegraph): packages of 3.2.0 and later versions
- [OpenSceneGraph, stable releases](https://www.openscenegraph.com/index.php/download-section/stable-releases): the project's own page

## Related formats

- [OpenSceneGraph IVE](../o/openscenegraph-ive.md) is the older binary format.
- [3D Tiles tile files](../0-9/3d-tiles.md) is what city models in OSGB are often converted to.

## Technical specification

**Start of the binary form**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | two marks, 0x6C910EA1 and 0x1AFB4545; they also show the byte order of all that follows |
| 8 | 4 | content: 1 scene, 2 picture, 3 object |
| 12 | 4 | version of the file |
| 16 | 4 | flags: 1 = a list of extensions follows, 2 = the file has a schema, 4 = blocks have a size |
| 20 | ? | with flag 1: the number of extensions, then name and version of each |
|  | ? | name of the packing as a text; `0` for none, `zlib` for zlib |
|  | rest | the data, packed as named |

With flag 2, the data begin with a text that lists the fields of every class.

**Texts** have a 32-bit length and then the characters. **Yes or no** is one byte.

**Objects.** An object is the name of its class as a text, such as `osg::Geode`, then the size of the block if flag 4 is set, then a 32-bit number that is unique in the file, then the fields. If the number has been used before, it means the same object again and there are no fields. The name `NULL` stands for no object. The size counts from the place where the size itself begins, so that a reader can jump over a class it does not know. The fields of the parent classes come first, beginning with `osg::Object`: a name, a number from 0 to 2 that says whether the object may change, and one byte for user data. Many fields have one byte in front that says whether the field is there.

**Arrays up to version 111.** A number for the array, the type, the number of elements, then the elements. If the number of the array has been used before, it means the same array again and nothing follows.

| Type | Element |
|---|---|
| 0, 1 | 8-bit whole number, signed and unsigned |
| 2, 3 | 16-bit whole number, signed and unsigned |
| 4, 5 | 32-bit whole number, signed and unsigned |
| 6, 7 | float, double |
| 11 | four unsigned bytes, for colours |
| 15, 16, 17 | 2, 3 or 4 floats |
| 18, 19, 20 | 2, 3 or 4 doubles |

The types 8 to 10, 12 to 14 and 21 to 31 are other groups of whole numbers; 32 and 33 are 64-bit whole numbers.

**Arrays from version 112 on** are objects like the others: the name of the class, such as `osg::Vec3Array`, then the size of the block, the number of the object, a few settings, the number of elements and the elements.

**Drawing orders up to version 111.** The type, the OpenGL mode (such as 4 for triangles), from version 97 on the number of copies, and then:

| Type | What follows |
|---|---|
| 50 | first corner, number of corners |
| 51 | first corner, number of strips, length of each |
| 52, 53, 54 | number of indexes, then the indexes with 8, 16 or 32 bits |

From version 112 on, drawing orders are objects too, with names such as `osg::DrawElementsUShort`.

**Pictures** are stored as raw pixels, as a whole picture file such as JPEG or PNG, or only as a file name.

**The text form** has the same objects and fields, with names and curly brackets: `osg::Group {` … `}`. Its head has the lines `#Version` with the number and `#Generator` with the name and version of the program.

## Open questions and notes

- SClass reads only the arrays and drawing orders of the time before version 112.
- The fields of each class are written down only in the source of the library, in its many small files called serializers.
- The repositories of go-osg and SClass hold instruction files for AI tools. Whether the files named here were written with such a tool is not known.

## Sources

- [ReaderWriterOSG2.cpp](https://github.com/openscenegraph/OpenSceneGraph/blob/8cead3e3340e521726127e1c7aa802c1a37b6214/src/osgPlugins/osg/ReaderWriterOSG2.cpp)
- [BinaryStreamOperator.h](https://github.com/openscenegraph/OpenSceneGraph/blob/8cead3e3340e521726127e1c7aa802c1a37b6214/src/osgPlugins/osg/BinaryStreamOperator.h)
- [AsciiStreamOperator.h](https://github.com/openscenegraph/OpenSceneGraph/blob/8cead3e3340e521726127e1c7aa802c1a37b6214/src/osgPlugins/osg/AsciiStreamOperator.h)
- [InputStream.cpp](https://github.com/openscenegraph/OpenSceneGraph/blob/8cead3e3340e521726127e1c7aa802c1a37b6214/src/osgDB/InputStream.cpp)
- [DataTypes](https://github.com/openscenegraph/OpenSceneGraph/blob/8cead3e3340e521726127e1c7aa802c1a37b6214/include/osgDB/DataTypes)
- [OSGBParser.cpp](https://github.com/sswroom/SClass/blob/518911f51c51104e84181e6184b7676d4d8a089e/src/Parser/FileParser/OSGBParser.cpp)
- [README of go-osg](https://github.com/flywave/go-osg/blob/7a8e5b70dc5b4ac6ced27c6d3f1b723d8f5d5caf/README.md)
- [InputStream](https://github.com/openscenegraph/OpenSceneGraph/blob/8cead3e3340e521726127e1c7aa802c1a37b6214/include/osgDB/InputStream)
- [Array.cpp](https://github.com/openscenegraph/OpenSceneGraph/blob/8cead3e3340e521726127e1c7aa802c1a37b6214/src/osgWrappers/serializers/osg/Array.cpp)
- [Geometry.cpp](https://github.com/openscenegraph/OpenSceneGraph/blob/8cead3e3340e521726127e1c7aa802c1a37b6214/src/osgWrappers/serializers/osg/Geometry.cpp)
- [PrimitiveSet.cpp](https://github.com/openscenegraph/OpenSceneGraph/blob/8cead3e3340e521726127e1c7aa802c1a37b6214/src/osgWrappers/serializers/osg/PrimitiveSet.cpp)
- [Object.cpp](https://github.com/openscenegraph/OpenSceneGraph/blob/8cead3e3340e521726127e1c7aa802c1a37b6214/src/osgWrappers/serializers/osg/Object.cpp)
- [OpenSceneGraph, at Just Solve the File Format Problem](http://fileformats.archiveteam.org/wiki/OpenSceneGraph)
