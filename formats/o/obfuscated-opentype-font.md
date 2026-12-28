---
id: obfuscated-opentype-font
name: "Obfuscated OpenType font"
also_known_as: ["ODTTF", "embedded font of Office Open XML"]
kinds: ["font"]
extensions: ["odttf"]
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
opened_by: "library"
status: researched
needs: ["date", "samples", "specification"]
---

# Obfuscated OpenType font

A font inside a Word document in the Office Open XML format. It is an ordinary font file, but its first 32 bytes are changed with a key, so that the font can't simply be taken out and installed.

## How to recognise it

There is no fixed start, as the first 32 bytes depend on the key. The files are found inside a `.docx` archive and have the extension `.odttf`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [docx4j](https://github.com/plutext/docx4j/tree/744304582b6b3a363944fd6542d4b4490f3376b4) | free Java library; it turns the font back into a normal one |

## Documentation

- [docx4j: ObfuscatedFontPart.java](https://github.com/plutext/docx4j/blob/744304582b6b3a363944fd6542d4b4490f3376b4/docx4j-core/src/main/java/org/docx4j/openpackaging/parts/WordprocessingML/ObfuscatedFontPart.java): the way back to the normal font

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [OpenType and TrueType font](../o/opentype-font.md): what the file is after the change

## Technical specification

From the source of docx4j, which points to section 2.8.1 in part 4 of the standard Ecma-376.

- The key is a GUID in the document that uses the font, such as `{1DF903E3-2F14-4575-8028-881FEBABF2AB}`.
- Written without the braces and hyphens, it gives 16 bytes. These are taken in reverse order.
- Bytes 0 to 15 of the file are combined with them by exclusive or, and so are bytes 16 to 31.
- The rest of the font is not changed.

## Open questions and notes

- Still to find out: the text of the standard

## Sources

- Date: no source
- [docx4j: ObfuscatedFontPart.java](https://github.com/plutext/docx4j/blob/744304582b6b3a363944fd6542d4b4490f3376b4/docx4j-core/src/main/java/org/docx4j/openpackaging/parts/WordprocessingML/ObfuscatedFontPart.java)
