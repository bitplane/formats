---
id: icon-library
name: "Icon library"
also_known_as: []
kinds: ["icon or cursor"]
extensions: ["icl", "dll"]
mime_types: []
platforms: []
developers: []
first_released: "~1991"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Icon library"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# Icon library

Icon library is a loosely-defined family of Microsoft Windows file formats that store multiple [icons](../i/ico.md) in a [DLL](https://fileformats.archiveteam.org/wiki/Dynamic-link_library_(Windows)) or DLL-like [NE](https://fileformats.archiveteam.org/wiki/New_Executable) or [PE](https://fileformats.archiveteam.org/wiki/Portable_Executable) file.

## How to recognise it

There's no simple way to determine that an NE or PE file contains only icons.

Refer to the articles listed above for specific derivative formats.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark (C, open source) | unpacks the pictures inside: extracts icon resources from NE and PE files, which is what an .icl is |
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | unpacks the pictures inside: layout from: published spec; reads the icon groups of NE and PE libraries; own claims: written files checked with IrfanView |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: published spec.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [ExtractIcon function](http://msdn.microsoft.com/en-us/library/windows/desktop/ms648068%28v=vs.85%29.aspx)
- [ICL extractor programs](http://en.softonic.com/s/icl-extractor)

## Documentation

### More links

- [Icon library (RW-Designer)](http://www.rw-designer.com/icon-library-icl)
- [ICO (file format)](https://en.wikipedia.org/wiki/ICO_%28file_format%29)

## Samples

- <http://cd.textfiles.com/desktopworks/ICON_LIB/>
- [Zapaticons](http://zapatopi.net/icon/)
- [VARICONS.ZIP](http://cd.textfiles.com/svgold/CDR56/VARICONS.ZIP) → MORICONS.DLL
- [Pegasus Vol.7](https://archive.org/details/pegasusvol7) → PEGASUS/WIN95/FUN/NEKO9510.ZIP → *.icl (some NE format, some PE)
- [TBAR32.ZIP](http://cd.textfiles.com/psl/pslv5nv02/WIN/UT_SYSTM/TBAR32.ZIP) → TOOLBAR.ICL (PE format)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Discussion

Broadly speaking, an icon library could be any such file whose only significant content is icon resources. An example is the moricons.dll file included with Windows 3.1 and later.

More narrowly, there are varieties of this format that use a special filename extension, and/or have other distinguishing characteristics. One of the most notable is the .icl format made by Icon Manager (and later Microangelo) by Impact Software.

### Formats

Some specific Icon library formats have their own article:
- [Icon library (Easy Icons)](../i/icon-library-easy-icons.md) (.icl)
- [Icon library (hDC Icon Designer)](../i/icon-library-hdc-icon-designer.md) (.il)
- [Icon library (Impact Software)](../i/icon-library-impact-software.md) (.icl)
- [Icon library (Norton Icon Editor)](../i/icon-library-norton-icon-editor.md) (.nil)

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Icon_library), CC0
- [deark: `modules/exe.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/exe.c)
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/IconLibrary`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/IconLibrary)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 201
