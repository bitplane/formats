---
id: wpf-composite-font
name: "Windows composite font"
also_known_as: ["CompositeFont"]
kinds: ["document, catalogue or container"]
extensions: ["compositefont"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "2006"
date_basis: "sourced: Windows Presentation Foundation came with .NET Framework 3.0 on 6 November 2006"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: []
---

# Windows composite font

A font without letters of its own. The file is XML and tells which of the other fonts to use for each part of Unicode, so that one name covers all languages. It belongs to Windows Presentation Foundation, Microsoft's system for programs with rich graphics. `GlobalUserInterface.CompositeFont` is the best known.

## How to recognise it

XML with `<FontFamily` as its first element

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Windows Presentation Foundation](https://github.com/dotnet/wpf) (Windows, free under the MIT licence since 2018) | uses them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Microsoft: FontFamily class](https://learn.microsoft.com/en-us/dotnet/api/system.windows.media.fontfamily), part "Composite Fonts", with an example

## Samples

- [Four composite fonts in the source of Windows Presentation Foundation](https://github.com/dotnet/wpf/tree/239f8da8fbf8cf2a6cd0c793f0d02679bf4ccf6a/src/Microsoft.DotNet.Wpf/src/PresentationCore/Fonts): `GlobalMonospace`, `GlobalSansSerif`, `GlobalSerif` and `GlobalUserInterface`. They were not opened for this page

## Original software

None recorded yet.

## Related formats

- [TeX virtual font (VF)](../t/tex-virtual-font.md): the same idea for TeX

## Technical specification

From Microsoft's page. All measures are parts of the size of the font.

| Element | Meaning |
|---|---|
| `FontFamily` | with `Baseline` and `LineSpacing` |
| `FontFamily.FamilyNames` | names in several languages |
| `FontFamily.FamilyTypefaces` | the styles to offer: `Weight`, `Stretch`, `Style`, position and thickness of the lines under and through the text, height of capitals and small letters |
| `FontFamily.FamilyMaps` | list of `FontFamilyMap` |

A `FontFamilyMap` has `Unicode`, one or more ranges in hex, `Target`, the names of fonts to try, and `Scale`, a factor for the size. The first that fits is taken.

## Open questions and notes

None recorded yet.

## Sources

- Date: [.NET Framework version history](https://en.wikipedia.org/wiki/.NET_Framework_version_history) and [Windows Presentation Foundation](https://en.wikipedia.org/wiki/Windows_Presentation_Foundation)
- [Microsoft: FontFamily class](https://learn.microsoft.com/en-us/dotnet/api/system.windows.media.fontfamily)
