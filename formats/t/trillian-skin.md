---
id: trillian-skin
name: "Trillian Skin"
also_known_as: ["Stixe"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["zip"]
mime_types: []
platforms: ["Windows"]
developers: ["Cerulean Studios"]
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
needs: ["date", "samples", "documentation"]
---

# Trillian Skin

A skin for the chat program Trillian: a folder with a short description, XML files and picture sheets. It is passed on as a ZIP archive.

## How to recognise it

A folder or ZIP archive with the files `desc.ini` and `trillian.xml`.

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

None recorded yet.

## Original software

None recorded yet.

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

- This rests on one skin for Trillian 5. Older skins may be built in another way.

## Sources

- Date: no source
- [TrillianLiveMessagewindow, README](https://github.com/dizzy-egg/TrillianLiveMessagewindow/blob/3ebdb2f88a9415aaa50b4d61a6079f8f04ddb439/README.md)
- [TrillianLiveMessagewindow, desc.ini](https://github.com/dizzy-egg/TrillianLiveMessagewindow/blob/3ebdb2f88a9415aaa50b4d61a6079f8f04ddb439/skins/TrillianLiveMessagewindow/desc.ini)
- [TrillianLiveMessagewindow, trillian.xml](https://github.com/dizzy-egg/TrillianLiveMessagewindow/blob/3ebdb2f88a9415aaa50b4d61a6079f8f04ddb439/skins/TrillianLiveMessagewindow/trillian.xml)
- [TrillianLiveMessagewindow, buttons.dtd](https://github.com/dizzy-egg/TrillianLiveMessagewindow/blob/3ebdb2f88a9415aaa50b4d61a6079f8f04ddb439/skins/TrillianLiveMessagewindow/buttons.dtd)
