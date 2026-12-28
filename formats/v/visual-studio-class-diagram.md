---
id: visual-studio-class-diagram
name: "Visual Studio class diagram"
also_known_as: ["Class Designer diagram"]
kinds: ["vector"]
extensions: ["cd"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "2005"
date_basis: "sourced: Class Designer came with Visual Studio 2005, K. Katona's paper"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["documentation", "second reader"]
---

# Visual Studio class diagram

Diagram of the classes in a program, drawn by the Class Designer of Microsoft's Visual Studio. The file is XML and holds only the looks: where each class stands and which lines are drawn. What the class contains is read from the source code each time.

## How to recognise it

- Ending `.cd`
- XML, often with a byte order mark, whose outermost element is `<ClassDiagram MajorVersion="1" MinorVersion="1">`

## Versions and variants

The example files opened all give version 1.1.

## What opens it

| Program | What it does |
|---|---|
| [Class Designer](https://learn.microsoft.com/en-us/visualstudio/ide/class-designer/designing-and-viewing-classes-and-types) | component of Visual Studio, for C#, Visual Basic and C++; not for .NET Core and .NET 5 or later. It exports the diagram as an image |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Developing with the Class Designer](https://conf.uni-obuda.hu/sisy2006/47_Katona.pdf), paper by K. Katona (2006), with an example and the meaning of the hash value
- [Designing and viewing classes and types](https://learn.microsoft.com/en-us/visualstudio/ide/class-designer/designing-and-viewing-classes-and-types), Microsoft's help. It does not describe the file
- No official description of the elements was found

## Samples

- [ge_ClassDiagram.cd](https://github.com/akapetanovic/ASTERIX-ANALYSER-and-DATA-DISPLAY/blob/248725739ce2417b44f7baa5c9063ffb70772d2c/KML/ge_ClassDiagram.cd), with comments, nested types and lines
- [ClassDiagram.cd](https://github.com/Ted-Jin-Lab/GrasshopperPlugins/blob/9b362cb4187cb5fa1aef67ec489a26dbdee0d2a3/ArchiTed_Grasshopper/ClassDiagram.cd), with associations
- [Base.cd](https://github.com/filoe/cscore/blob/74ccb4d7e1211690876b20c816181f4d811f48aa/CSCore/Base.cd), C#
- [ClassDiagram.cd](https://github.com/AbdallahHemdan/Paint-For-Kids/blob/3aa7f30ed201b2f980542932dba86154d96bd45f/ClassDiagram.cd), a C++ project

## Original software

- [Visual Studio 2005 Professional](https://archive.org/details/en_vs_2005_pro_dvd_202207)
- [Visual Studio 2008](https://archive.org/details/VisualStudio2008_Collection), a collection

Neither was opened for this page.

## Related formats

- [Eclipse UML2 Tools diagram](../e/eclipse-uml2-tools-diagram.md), [ObjectAid UML Explorer diagram](../o/objectaid-ucls.md) and [Together diagram](../t/together-diagram.md): class diagrams of other programming tools

## Technical specification

XML text in UTF-8. The list below was gathered from eight example files.

### Shapes

`Class`, `Interface`, `Struct` and `Enum` stand directly under `ClassDiagram`. `Name` is the full name of the type; `Collapsed="true"` shows the box closed.

| Element inside a shape | Holds |
|---|---|
| `Position` | `X`, `Y`, `Width`, sometimes `Height` |
| `TypeIdentifier` | `HashCode` (32 bytes in Base64), `FileName` of the source code, sometimes `NewMemberFileName` |
| `Compartments` | `Compartment` with a `Name` such as `Methods` and `Collapsed` |
| `Members` | `Method`, `Property` or `Field` with a `Name` and `Hidden="true"` |
| `ShowAsAssociation`, `ShowAsCollectionAssociation` | members drawn as a line to another class instead of a text line |
| `NestedTypes` | shapes of types declared inside this one |
| `Lollipop` | `Position` of the sign for an interface on the edge of the box |
| `InheritanceLine` | `Type`, and `Path` with `Point` elements (`X`, `Y`); `ManuallyRouted`, `FixedFromPoint`, `FixedToPoint` |
| `AssociationLine` | the same with the `Name` of the member; `MemberNameLabel` for its text |

### Other elements

`Comment` has `CommentText` and a `Position`. `Font` gives `Name` and `Size` for the whole diagram. The attributes `MembersFormat` and `GroupingSetting` of `ClassDiagram` choose how members are shown and grouped.

### Finding the class again

A shape is tied to the code by the full name. If there is no type of that name any more, the designer compares the hash value, which is made from the signatures of the members, with the classes in the same source file.

## Open questions and notes

- The unit of the coordinates was not found
- Fields and methods are not stored, so the picture cannot be redrawn without the source code
- How the hash value is worked out is not known

## Sources

- [Developing with the Class Designer](https://conf.uni-obuda.hu/sisy2006/47_Katona.pdf)
- [Designing and viewing classes and types](https://learn.microsoft.com/en-us/visualstudio/ide/class-designer/designing-and-viewing-classes-and-types)
