---
id: wpf-composite-font
name: "Windows composite font"
also_known_as: ["CompositeFont"]
kinds: ["document, catalogue or container"]
extensions: ["compositefont"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples"]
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
| Windows Presentation Foundation | uses them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Microsoft: FontFamily class](https://learn.microsoft.com/en-us/dotnet/api/system.windows.media.fontfamily), part "Composite Fonts", with an example

## Samples

None recorded yet.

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

- Date: no source
- [Microsoft: FontFamily class](https://learn.microsoft.com/en-us/dotnet/api/system.windows.media.fontfamily)
