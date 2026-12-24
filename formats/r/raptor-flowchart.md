---
id: raptor-flowchart
name: "RAPTOR flowchart"
also_known_as: ["Rapid Algorithmic Prototyping Tool for Ordered Reasoning"]
kinds: ["vector"]
extensions: ["rap"]
mime_types: []
platforms: ["Windows"]
developers: ["Martin Carlisle and others"]
first_released: "unknown"
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "second reader"]
---

# RAPTOR flowchart

Flowchart of RAPTOR, a teaching program in which a drawn flowchart can be run step by step. The Windows version saves its own .NET objects directly. So the file mixes the picture with the program.

## How to recognise it

The file begins with a .NET object stream: `00 01 00 00 00 FF FF FF FF 01 00 00 00 00 00 00 00`. Other .NET programs write the same bytes. Names such as `raptor.Oval` follow later in the file.

## Versions and variants

- The version number in the file is 17, or 18 in the object-oriented mode. Files before version 11 hold only one chart and no number at the start.
- The newer version for several systems, RAPTOR Avalonia, saves an XML file. The web site says that it can open some old files if their names are changed to end in `.oldrap`. The Windows version cannot open the new files. The layout of the XML is not described here.

## What opens it

| Program | What it does |
|---|---|
| [RAPTOR](https://raptor.martincarlisle.com/) | free; the original program for Windows. RAPTOR Avalonia is for several systems |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Visual_Flow_Form.cs](https://github.com/TheFern2/raptor/blob/b403912189eb6549ecbe7390df6be513d4707da8/Visual_Flow_Form.cs), saving and loading in the author's source, which is in the public domain.
- [Component.cs](https://github.com/TheFern2/raptor/blob/b403912189eb6549ecbe7390df6be513d4707da8/Component.cs), [Oval.cs](https://github.com/TheFern2/raptor/blob/b403912189eb6549ecbe7390df6be513d4707da8/Oval.cs), [Rectangle.cs](https://github.com/TheFern2/raptor/blob/b403912189eb6549ecbe7390df6be513d4707da8/Rectangle.cs), [Parallelogram.cs](https://github.com/TheFern2/raptor/blob/b403912189eb6549ecbe7390df6be513d4707da8/Parallelogram.cs), [IF_Control.cs](https://github.com/TheFern2/raptor/blob/b403912189eb6549ecbe7390df6be513d4707da8/IF_Control.cs) and [Loop.cs](https://github.com/TheFern2/raptor/blob/b403912189eb6549ecbe7390df6be513d4707da8/Loop.cs), the symbols.
- [.NET Remoting: Binary Format](https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-nrbf/a7e578d3-400a-4249-9424-7529d10d1b3c), Microsoft's description of the object stream.

## Samples

- [raptor-flowchart-examples](https://github.com/alexanderwood/raptor-flowchart-examples), small charts, some with a picture of the result.

## Original software

RAPTOR (Martin Carlisle and others), written in A# and C#.

## Related formats

None known.

## Technical specification

The file is a row of objects written with .NET's `BinaryFormatter`, one stream after the other:

| Object | |
|---|---|
| whole number | version, 17; in the object-oriented mode 18 |
| true or false | loops run the other way round; from version 13 |
| whole number | number of tabs |
| for each tab three objects: text, | name |
| `Subchart_Kinds`, | 0 chart, 1 procedure, 2 function, 3 UML diagram; from version 14 |
| whole number | number of parameters, only for procedures and functions; from version 15 |
| then for each tab two objects: `Oval`, | the start symbol. All others hang on it |
| row of bytes | handwritten notes as Microsoft Ink, one byte if the program runs without Ink; from version 17 |
| `logging_info` | log of the work; from version 4 |
| true or false | compiled chart; from version 6 |
| GUID | number of the file; from version 8 |

In the object-oriented mode the first tab is the class diagram of NClass, and its data comes in between. Files before version 11 hold a single `Oval` with its chart and no version at the start.

### Symbols

| Class | What | Its own fields |
|---|---|---|
| `Oval` | start and end | |
| `Oval_Procedure` | start of a procedure | `_numparams`, then `_paramname`, `_paraminput` and `_paramoutput`, each with a number |
| `Rectangle` | assignment or call | `_kind`: 0 assignment, 1 call |
| `Parallelogram` | input or output | `_is_input`, `_prompt`, `_new_line`, `_input_expression` |
| `IF_Control` | question | `_left_Child` = yes, `_right_Child` = no |
| `Loop` | loop | `_before_Child` and `_after_Child`: the symbols before and after the question |

Fields that all symbols have:

| Field | |
|---|---|
| `_x_location`, `_y_location` | place |
| `_head_height`, `_head_width` | size; the same names with `Orig` give the size before zooming |
| `_connector_length` | length of the line to the next symbol |
| `_text_str` | text in the symbol |
| `_Successor` | next symbol |
| `_parent`, `_is_child`, `_is_beforeChild`, `_is_afterChild` | place inside a question or loop |
| `_FP` | space taken: left, right, height |
| `_comment` | speech bubble with lines of text and a place |
| `_created_guid`, `_changed_guid` | random numbers given when the symbol was made and last changed; from version 12 |

No picture is stored. A reader draws the symbols from these fields.

## Open questions and notes

- The log holds the name of the user and of the computer for each time the file was opened, saved or pasted into. So a file tells more than its picture
- The layout was read from the source code of the program. No file was compared, and no second reader was found
- Microsoft has withdrawn `BinaryFormatter`, because reading objects from an unknown file can run foreign code. A new reader should take the bytes apart itself

## Sources

- Date: no source
- [Visual_Flow_Form.cs](https://github.com/TheFern2/raptor/blob/b403912189eb6549ecbe7390df6be513d4707da8/Visual_Flow_Form.cs)
- [Component.cs](https://github.com/TheFern2/raptor/blob/b403912189eb6549ecbe7390df6be513d4707da8/Component.cs)
- [Oval.cs](https://github.com/TheFern2/raptor/blob/b403912189eb6549ecbe7390df6be513d4707da8/Oval.cs)
- [Rectangle.cs](https://github.com/TheFern2/raptor/blob/b403912189eb6549ecbe7390df6be513d4707da8/Rectangle.cs)
- [Parallelogram.cs](https://github.com/TheFern2/raptor/blob/b403912189eb6549ecbe7390df6be513d4707da8/Parallelogram.cs)
- [IF_Control.cs](https://github.com/TheFern2/raptor/blob/b403912189eb6549ecbe7390df6be513d4707da8/IF_Control.cs)
- [Loop.cs](https://github.com/TheFern2/raptor/blob/b403912189eb6549ecbe7390df6be513d4707da8/Loop.cs)
- [.NET Remoting: Binary Format](https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-nrbf/a7e578d3-400a-4249-9424-7529d10d1b3c)
