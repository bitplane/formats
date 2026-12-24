---
id: microsoft-office-drawing
name: "Microsoft Office Drawing"
also_known_as: ["OfficeArt", "Escher", "MS-ODRAW"]
kinds: ["vector"]
extensions: ["msod"]
mime_types: ["image/x-msod"]
platforms: []
developers: ["Microsoft"]
first_released: "1996"
date_basis: "sourced"
registry_ids:
  just_solve: "Microsoft Office Drawing"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["versions", "samples"]
---

# Microsoft Office Drawing

The shapes, pictures and drawings inside old Microsoft Office files, such as `.doc`, `.xls` and `.ppt`. It is not a file of its own. Microsoft calls it OfficeArt.

## How to recognise it

Inside Office files it has no signature of its own. Each record has a type between `F000` and `FFFF`.

The Linux list of file types (shared-mime-info) gives it the name `image/x-msod` and the extension `.msod`. No program that saves such a file was found.

## Versions and variants

Microsoft's document covers Office 97 to 2007. Which parts came with which version was not looked up.

## What opens it

| Program | What it does |
|---|---|
| Microsoft Office | the original programs |
| LibreOffice | draws the shapes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MS-ODRAW: Office Drawing Binary File Format](https://learn.microsoft.com/en-us/openspecs/office_file_formats/ms-odraw/), the full specification by Microsoft
- [Microsoft Office 97 Drawing File Format](https://chicago.sourceforge.net/devel/docs/escher/index.html): an older description by Microsoft, on a site for the Chicago project

## Samples

None recorded yet.

## Original software

- Microsoft Office 97 and later

## Related formats

- [WMF](../w/windows-metafile.md) and [EMF](../e/enhanced-metafile.md): kinds of picture that can be inside

## Technical specification

From Microsoft's older description. The low byte comes first.

Everything is made of records. Each begins with 8 bytes: 4 bits for the version, 12 bits for the "instance", a 16-bit type, and the length of the rest. Some records only hold other records; their version is 15. A reader can skip types that it doesn't know.

| Type | What it is |
|---|---|
| `F000` | facts for the whole document |
| `F001` | the store of all pictures |
| `F007` | one picture in the store |
| `F002` | one drawing: a page, sheet or slide |
| `F003` | a group of shapes |
| `F004` | one shape |
| `F00A` | the shape's number and flags; the instance is the kind of shape |
| `F00B` | the shape's properties, as pairs of number and value |
| `F00D` | its text, in the program's own form |
| `F00F`, `F010` | its place |

A picture is kept once, even if many shapes use it. WMF, EMF and PICT pictures are packed with zlib. JPEG, PNG and DIB pictures are stored as they are, after a short header.

When a drawing is copied to the clipboard, Office writes a form that doesn't depend on the program.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Microsoft_Office_97>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Microsoft_Office_Drawing), CC0
- [LibreOffice: `msdffimp.cxx`](https://github.com/LibreOffice/core/blob/3a7f6466a5e0a78109ae5b55555a121eb7477c9f/filter/source/msfilter/msdffimp.cxx)
- <https://learn.microsoft.com/en-us/openspecs/office_file_formats/ms-odraw/>
- <https://chicago.sourceforge.net/devel/docs/escher/index.html>
- [shared-mime-info](https://gitlab.freedesktop.org/xdg/shared-mime-info): `image/x-msod`
