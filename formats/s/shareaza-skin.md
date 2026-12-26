---
id: shareaza-skin
name: "Shareaza Skin"
also_known_as: ["sks"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["sks"]
mime_types: []
platforms: ["Windows"]
developers: ["Shareaza"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "specification"]
---

# Shareaza Skin

A skin for the file sharing program Shareaza: a ZIP archive with an XML file and the pictures it names. Translations of the program use the same files.

## How to recognise it

A ZIP archive with an XML file whose main element is `skin` with the name space `http://www.shareaza.com/schemas/Skin.xsd`.

## Versions and variants

- **Skin**: `type="Skin"` in the element `manifest`.
- **Language**: `type="language"`, with texts instead of pictures.

## What opens it

| Program | What it does |
|---|---|
| Shareaza | unpacks and uses them |
| Any ZIP program | unpacks them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Skinning tutorial](https://shareaza.sourceforge.net/mediawiki/Skinning_tutorial) in the wiki of Shareaza. The page is a recovered copy, and its links to the details of each element are mostly broken.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

| Element | What it is |
|---|---|
| `manifest` | name, author, description, link, version, type, and `dir` for the direction of writing |
| `colourScheme` | the colours of the program |
| `watermarks` | background pictures, each with a `target` and a `path` |
| `windowSkins` | the frames of the windows |
| `commandImages` | the pictures on toolbars and in menus |
| `menus`, `toolbars`, `fonts`, `documents` | other parts of the program |
| `tipMap`, `controlTips`, `dialogs`, `commandTips`, `strings`, `listColumns` | texts, for translations |

The tutorial advises BMP pictures with 256 colours. The finished folder is packed as a ZIP archive, and the extension is changed to `.sks`.

## Open questions and notes

- The source of the program wasn't read.
- Still to find: full list of elements

## Sources

- Date: no source
- [Shareaza wiki, Skinning tutorial](https://shareaza.sourceforge.net/mediawiki/Skinning_tutorial)
