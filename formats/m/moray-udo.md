---
id: moray-udo
name: "Moray user defined object (UDO)"
also_known_as: ["Moray UDO", "User Defined Object"]
kinds: ["3D model or scene"]
extensions: ["udo"]
mime_types: []
platforms: ["Windows", "DOS"]
developers: ["Lutz Kretzschmar"]
first_released: "<=1997"
date_basis: "sourced limit: the web archive saved a description of the format on 16 July 1997"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Moray user defined object (UDO)

A line drawing of an object for Moray, a shareware modeller for the ray tracer POV-Ray. Moray shows the lines; the real object stands in a [POV-Ray](../p/pov-ray-scene.md) file next to it.

## How to recognise it

A text file. It normally starts with `Version 1`, followed by `IncludeFile 'NAME.INC'` and headings such as `[Name:Vertices]` and `[Name:Edges]`.

## Versions and variants

The number of the format has stayed at 1. Later versions of Moray read more:

| Moray | New |
|---|---|
| 3.3 | names of textures, colours of the lines |
| 3.5 | faces, for a shaded view |

## What opens it

| Program | What it does |
|---|---|
| Moray | reads; the original program |
| Rhino | writes a `.udo` file together with its `.inc` file |

No free reader was found; a search on GitHub had no result.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [UDO File Format, 24 September 2002 (ZIP with a Word file, archive copy)](http://web.archive.org/web/20061231233809/http://www.stmuc.com:80/moray/download/pub/moray/udospecs.zip); the maker's site no longer exists
- [Rhino 8: Moray UDO export](https://docs.mcneel.com/rhino/8/help/en-us/fileio/moray_udo_udo_export.htm)
- Older descriptions of the format, from the maker's site: [saved in July 1997](https://web.archive.org/web/19970716171132/http://www.stmuc.com:80/ftp/pub/moray/udofrmt.zip) and [in June 1998](https://web.archive.org/web/19980611075614/http://www.stmuc.com:80/ftp/pub/moray/udoformt.zip)

## Samples

None recorded yet.

## Original software

- [Moray 3.3](https://web.archive.org/web/20040407022647/http://www.stmuc.com:80/ftp/pub/moray/moraywin33.exe) (Lutz Kretzschmar, Windows)
- [Moray 3.2](https://web.archive.org/web/20010414021551/http://www.stmuc.com:80/ftp/pub/moray/moraywin32.exe) (Windows)
- [Moray 3.1](https://web.archive.org/web/20000930221803/http://www.stmuc.com:80/ftp/pub/moray/moraywin31.exe) (Windows)
- [Moray 3.0](https://web.archive.org/web/19980611075358/http://www.stmuc.com:80/ftp/pub/moray/moraywin.exe) (Windows)
- [Moray 2.5](https://web.archive.org/web/19970716170945/http://www.stmuc.com:80/ftp/pub/moray/moray25.zip) (DOS)

All are copies of the maker's site in the web archive. None of them was opened for this page.

## Related formats

- [POV-Ray scene](../p/pov-ray-scene.md): the format of the paired `.inc` file

## Technical specification

Blank lines are skipped, and `;` starts a comment that runs to the end of the line. Capital and small letters mean the same. The fields of a line are separated by blanks or tabs, never by commas.

First come lines for the whole file:

| Line | Meaning |
|---|---|
| `Version 1` | version of the format; 1 if the line is missing |
| `IncludeFile 'MYOBJ.INC'` | the POV-Ray file, without a path. It must be there. |
| `Name 'MyObject'` | name for the object or, with several, for the group. Without it Moray uses `UsrDef001`. |

Then follow sections for each object. The heading is the object's name, a colon and the kind of section. The POV-Ray file must have a `#declare` with the same name.

| Section | Contents |
|---|---|
| `[Name:Vertices]` | the number of points, then x, y and z of one point per line. Must be there. |
| `[Name:Edges]` | the number of lines, then two point numbers per line. Must be there, after the points. |
| `[Name:Faces]` | the number of faces, then three or four point numbers per line, against the clock |
| `[Name:Transforms]` | `Scale`, `Rot` and `Trans`, each with three numbers. Their order in the file doesn't matter, and they count only when the object is first brought in. |
| `[Name:Texture]` | says by its presence that the POV-Ray file already gives the object a texture. Lines `UsesTexture name` make Moray create a simple texture of that name, unless `defined` follows. |
| `[Name:Colors]` | `RGB` and three numbers up to 255, the colour of the lines |

Point numbers start at 0. The POV-Ray object should lie at its own origin, so that it turns round its own axes.

## Open questions and notes

- The description doesn't say in which order the turns round x, y and z are made.
- Moray's own scene files (`.mdl`) are something else and are not described here.

## Sources

- [UDO File Format, 24 September 2002 (ZIP with a Word file, archive copy)](http://web.archive.org/web/20061231233809/http://www.stmuc.com:80/moray/download/pub/moray/udospecs.zip)
- [Rhino 8: Moray UDO export](https://docs.mcneel.com/rhino/8/help/en-us/fileio/moray_udo_udo_export.htm)
- Date: [the description saved in July 1997](https://web.archive.org/web/19970716171132/http://www.stmuc.com:80/ftp/pub/moray/udofrmt.zip)
