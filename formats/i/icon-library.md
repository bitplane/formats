---
id: icon-library
name: "Icon library"
also_known_as: []
kinds: ["icon or cursor"]
extensions: ["icl", "dll"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it; our estimate without a source: about 1991"
registry_ids:
  just_solve: "Icon library"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Icon library

Icon library is a loosely-defined family of Microsoft Windows file formats that store multiple [icons](../i/ico.md) in a [DLL](https://fileformats.archiveteam.org/wiki/Dynamic-link_library_(Windows)) or DLL-like [NE](https://fileformats.archiveteam.org/wiki/New_Executable) or [PE](https://fileformats.archiveteam.org/wiki/Portable_Executable) file.

## How to recognise it

There's no simple way to determine that an NE or PE file contains only icons.

Refer to the articles listed above for specific derivative formats.

## Versions and variants

See the four kinds listed in the technical specification.

## What opens it

| Program | What it does |
|---|---|
| deark | takes the icons out |
| PNGCrushCS (C#) | takes the icons out; made from a published description, and says that its files were checked with IrfanView |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [RW-Designer: Icon library](http://www.rw-designer.com/icon-library-icl)
- [Wikipedia: ICO](https://en.wikipedia.org/wiki/ICO_(file_format))

## Samples

- <http://cd.textfiles.com/desktopworks/ICON_LIB/>
- [Zapaticons](http://zapatopi.net/icon/)
- [VARICONS.ZIP](http://cd.textfiles.com/svgold/CDR56/VARICONS.ZIP) → MORICONS.DLL
- [Pegasus Vol.7](https://archive.org/details/pegasusvol7) → PEGASUS/WIN95/FUN/NEKO9510.ZIP → *.icl (some NE format, some PE)
- [TBAR32.ZIP](http://cd.textfiles.com/psl/pslv5nv02/WIN/UT_SYSTM/TBAR32.ZIP) → TOOLBAR.ICL (PE format)

## Original software

- Icon Manager, Easy Icons, hDC Icon Designer and Norton Icon Editor; see their pages

## Related formats

None recorded yet.

## Technical specification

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

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Icon_library), CC0
- [deark: `modules/exe.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/exe.c)
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/IconLibrary`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/IconLibrary)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 201
