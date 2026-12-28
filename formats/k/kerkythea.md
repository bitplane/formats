---
id: kerkythea
name: "Kerkythea scene"
also_known_as: ["Kerkythea XML"]
kinds: ["3D model or scene"]
extensions: ["xml"]
mime_types: []
platforms: ["Windows", "Linux", "Macintosh"]
developers: ["Ioannis Pantazopoulos"]
first_released: "2005"
date_basis: "sourced: [Wikipedia](https://en.wikipedia.org/wiki/Kerkythea)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["second reader"]
---

# Kerkythea scene

Scenes of Kerkythea, a free program that renders 3D scenes with lights and materials as in nature. The file is XML and holds everything: models, materials, lights, cameras and the settings of the renderer. Materials and settings are kept in files of the same form.

## How to recognise it

XML without the usual first line. A scene starts with `<Root Label="Default Kernel" Name="" Type="Kernel">`. In a file with settings the type is `Render Settings`, in a collection of materials `Material Librarian`.

## Versions and variants

None recorded for the file. Versions of the program, by Wikipedia:

| Version | Date |
|---|---|
| first one, for Windows | April 2005 |
| one that also runs on Linux | October 2005 |
| Kerkythea 2008 Echo (2.0) | January 2008 |
| Boost | 2013 |
| Kerkythea 2018 Boost | June 2018 |

## What opens it

| Program | What it does |
|---|---|
| Kerkythea (Windows, Linux and Mac, closed, free) | the program itself. It also takes in 3DS, OBJ and Silo models |
| Konvertor (Windows, closed) | names the format in its 3D list, for writing only |
| [Helix Toolkit](https://github.com/helix-toolkit/helix-toolkit/blob/ed5f1c197523c5da802dffe9b4767219908416a8/Source/HelixToolkit.Wpf/Exporters/KerkytheaExporter.cs) (open source, .NET) | writes scenes |
| [Wings 3D](https://github.com/dgud/wings/blob/80bfe29801de7baeced09c4c52d616d9c7c05c40/plugins_src/import_export/wpc_kerky.erl) (open source) | writes scenes, with its plugin for Kerkythea |

Thea Render is the paid program that followed Kerkythea. The author of a plugin for Wings 3D says that it [can use Kerkythea's files](https://www.wings3d.com/forum/printthread.php?tid=2613) too. The maker also gave out exporters for Blender, 3ds Max, Maya, GMax and SketchUp. No open reader was found.

## Documentation

No description by the maker was found.

- The [exporter of Helix Toolkit](https://github.com/helix-toolkit/helix-toolkit/blob/ed5f1c197523c5da802dffe9b4767219908416a8/Source/HelixToolkit.Wpf/Exporters/KerkytheaExporter.cs) and the [plugin of Wings 3D](https://github.com/dgud/wings/blob/80bfe29801de7baeced09c4c52d616d9c7c05c40/plugins_src/import_export/wpc_kerky.erl) have the names of most objects and parameters in plain words
- [Konvertor's 3D list](https://www.logipole.com/formats-3d-en.htm), which names the format

## Samples

- `Kerkythea Rendering System.rar` in this [item of the Internet Archive](https://archive.org/details/kerkythea-v2.0.19-windows): the scenes `DielectricThinGlass.xml`, `ExplodingSphere.xml` and `PhongWard.xml` in the folder `Examples`, and many files with settings

## Original software

- [Kerkythea 2.0.19](https://archive.org/details/kerkythea-v2.0.19-windows) (2008) for Windows at the Internet Archive. The item also has the files of the later "Boost Edition", whose readme is of 2018

The programs were not run for this page.

## Related formats

- [3D Studio scene (3DS, PRJ, MLI)](../0-9/3d-studio-3ds.md), [Wavefront OBJ model and MTL material](../w/wavefront-obj.md): models that the program can load

## Technical specification

This comes from 18 scenes, materials and settings that come with the Boost Edition. All were read with a program for XML.

The file has only a few kinds of elements. An `Object` can hold other objects and parameters:

```xml
<Object Identifier="./Modellers/3DS Modeller" Label="3DS Modeller" Name="3DS Modeller" Type="Modeller">
<Parameter Name="Import Scale" Type="Real" Value="0.01"/>
</Object>
```

| Attribute | Meaning |
|---|---|
| `Identifier` | which part of the program the object belongs to, written like a path |
| `Label`, `Name` | names |
| `Type` of an object | among others `Modeller`, `Image Handler`, `Ray Tracer`, `Scene`, `Surface`, `Material`, `Texture` |
| `Type` of a parameter | among others `Real`, `String`, `Boolean`, `Integer`, `RGB` |

A model has an object `Triangular Mesh`. Its numbers are lists inside parameters, and the `Value` of the parameter is the number of entries:

| List | Element | Content |
|---|---|---|
| `Vertex List` | `<P xyz="x y z"/>` | corners |
| `Normal List` | `<P xyz="x y z"/>` | directions |
| `Index List` | `<F ijk="0 1 2"/>` | triangles, counted from 0 |
| `Map Channel` | `<P xy="u v"/>` | places on a texture |

## Open questions and notes

- A list of all objects and parameters

## Sources

- [Kerkythea 2.0.19](https://archive.org/details/kerkythea-v2.0.19-windows): the scenes and settings in the package of the Boost Edition
- Date: [Kerkythea](https://en.wikipedia.org/wiki/Kerkythea) on Wikipedia
- [Exporter of Helix Toolkit](https://github.com/helix-toolkit/helix-toolkit/blob/ed5f1c197523c5da802dffe9b4767219908416a8/Source/HelixToolkit.Wpf/Exporters/KerkytheaExporter.cs)
- [Plugin of Wings 3D](https://github.com/dgud/wings/blob/80bfe29801de7baeced09c4c52d616d9c7c05c40/plugins_src/import_export/wpc_kerky.erl), its first lines
- [Wings2Thea](https://www.wings3d.com/forum/printthread.php?tid=2613), thread in the forum of Wings 3D, 2018
- The [website of the maker](https://web.archive.org/web/20070126091028/http://www.kerkythea.net:80/) in January 2007, which names "Kerkythea 2007"
- [Konvertor's 3D list](https://www.logipole.com/formats-3d-en.htm)
