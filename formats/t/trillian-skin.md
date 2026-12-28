---
id: trillian-skin
name: "Trillian Skin"
also_known_as: ["Stixe"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["zip"]
mime_types: []
platforms: ["Windows"]
developers: ["Cerulean Studios"]
first_released: "<=2002"
date_basis: "sourced limit: a program of September 2002 that is said to have skins in XML; 2002-09"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "documentation"]
---

# Trillian Skin

A skin for the chat program Trillian: a folder with a short description, XML files and picture sheets. It is passed on as a ZIP archive.

## How to recognise it

A folder or ZIP archive with the files `desc.ini` and `trillian.xml`. TrID looked at 19 zipped skins: these have `desc.txt` and `trillian.xml`, and pictures in BMP and ICO.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Trillian | uses them. One skin maker says that his skin doesn't work with version 6.4 and later |
| Any ZIP program | unpacks them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- No description by the maker is among the sources. The layout is taken from [a skin with its files](https://github.com/dizzy-egg/TrillianLiveMessagewindow/blob/3ebdb2f88a9415aaa50b4d61a6079f8f04ddb439/skins/TrillianLiveMessagewindow/trillian.xml).

## Samples

- [TrillianLiveMessagewindow](https://github.com/dizzy-egg/TrillianLiveMessagewindow/tree/3ebdb2f88a9415aaa50b4d61a6079f8f04ddb439/skins): two skins for Trillian 5 with all their files, `TrillianLiveMessagewindow` and `windows`; the first one also [as a ZIP archive](https://github.com/dizzy-egg/TrillianLiveMessagewindow/blob/3ebdb2f88a9415aaa50b4d61a6079f8f04ddb439/TrillianLiveMessagewindow.zip)

## Original software

- [Trillian 0.52](https://archive.org/details/trillian-v0.5x), the oldest version found
- [Trillian 0.70 to 0.73](https://archive.org/details/trillian-v0.7x) and [0.74](https://archive.org/details/tucows_193885_Trillian) (2002)
- [Trillian Pro 1.0](https://archive.org/details/trillianpro-v1.0) and [2.0](https://archive.org/details/trillianpro-v2.0x)
- [Trillian 3.0 and 3.1](https://archive.org/details/trillian-v3.x)
- [Trillian 4.0](https://archive.org/details/trillian-v4.0)

None of them was opened for this page.

## Related formats

None known.

## Technical specification

- `desc.ini` has a section with `Name`, `Description`, `Author`, `Link`, the version of Trillian it is for, and `Preview`, a picture. Further settings say whether the skin has its own icons, smileys, sounds or window layout.
- `trillian.xml` has the root element `trillian` with a `version`. Entities at the start draw in further XML and DTD files.

| Element | What it is |
|---|---|
| `skindesc` | name and author |
| `bitmap` | a name for a picture file. It can have a filter, such as `hueshift` for the colour |
| `source` | a name for a rectangle in a picture, with `left`, `top`, `right` and `bottom` |
| `slice` | the inner part of a rectangle, which is stretched |
| `window` | which pictures a window uses |

A button has one picture each for lying flat, for the pointer above it, pressed and switched off. The pictures are PNG and ICO files.

## Open questions and notes

- The layout above rests on one skin for Trillian 5. Older skins differ at least in `desc.txt` and the BMP pictures.

## Sources

- Date: [Trillian 0.74](https://archive.org/details/tucows_193885_Trillian), described as "a skinnable interface that uses XML"
- [TrID definition: Trillian zipped Skin](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/t/trill-skin.trid.xml)
- [TrillianLiveMessagewindow, README](https://github.com/dizzy-egg/TrillianLiveMessagewindow/blob/3ebdb2f88a9415aaa50b4d61a6079f8f04ddb439/README.md)
- [TrillianLiveMessagewindow, desc.ini](https://github.com/dizzy-egg/TrillianLiveMessagewindow/blob/3ebdb2f88a9415aaa50b4d61a6079f8f04ddb439/skins/TrillianLiveMessagewindow/desc.ini)
- [TrillianLiveMessagewindow, trillian.xml](https://github.com/dizzy-egg/TrillianLiveMessagewindow/blob/3ebdb2f88a9415aaa50b4d61a6079f8f04ddb439/skins/TrillianLiveMessagewindow/trillian.xml)
- [TrillianLiveMessagewindow, buttons.dtd](https://github.com/dizzy-egg/TrillianLiveMessagewindow/blob/3ebdb2f88a9415aaa50b4d61a6079f8f04ddb439/skins/TrillianLiveMessagewindow/buttons.dtd)
