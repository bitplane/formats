---
id: windows-fot
name: "Windows font resource file (FOT)"
also_known_as: ["scalable font resource"]
kinds: ["document, catalogue or container"]
extensions: ["fot"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "<=1993"
date_basis: "sourced limit: files on the disc of Windows NT 3.1"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification"]
---

# Windows font resource file (FOT)

A small helper file for a TrueType font on Windows 3.1. It has no letters, only the name of the `.ttf` file and some measures. Windows needed it to install the font.

## How to recognise it

`MZ`, as in a program. At offset 78 stands `This is a TrueType font, not a program`, by TrID's list.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Windows | makes them with the function `CreateScalableFontResource` and loads them with `AddFontResource` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Microsoft: CreateScalableFontResourceW](https://learn.microsoft.com/en-us/windows/win32/api/wingdi/nf-wingdi-createscalablefontresourcew)

## Samples

- [Win32 SDK with Windows NT 3.1](https://archive.org/details/win32-sdk-final-release-nt-31) (July 1993), on the disc: 14 files in the folder `MIPS`, for example `ARIAL.FOT`. They were not opened

## Original software

- [Win32 SDK with Windows NT 3.1](https://archive.org/details/win32-sdk-final-release-nt-31) (July 1993). It was not opened for this page

## Related formats

None known.

## Technical specification

From Microsoft's page and TrID's list. The file is a Windows library of the old, 16-bit kind: it begins with `MZ`, has `NE` at offset 128, and no program code is needed. A resource `FONTDIR` describes the font. The name of the `.ttf` file is stored with or without its folder, as the installing program asked for.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Win32 SDK with Windows NT 3.1](https://archive.org/details/win32-sdk-final-release-nt-31)
- First bytes: [TrID's definition list](https://mark0.net/soft-trid-deflist.html)
- [Microsoft: CreateScalableFontResourceW](https://learn.microsoft.com/en-us/windows/win32/api/wingdi/nf-wingdi-createscalablefontresourcew)
