---
id: deckcraft
name: "DeckCraft presentation"
also_known_as: ["SlideCraft presentation"]
kinds: ["document, catalogue or container"]
extensions: ["deckcraft", "slidecraft"]
mime_types: ["application/vnd.storyteller.deckcraft+zip", "application/vnd.storyteller.slidecraft+zip"]
platforms: ["Windows", "macOS", "Linux", "FreeBSD", "web browser"]
developers: ["Storytold (ArtCraft)"]
first_released: "2026"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# DeckCraft presentation

The presentation format of DeckCraft, an open program for slides. A file is a ZIP archive with the slides in JSON and the pictures, films and sounds beside them. The program was first called SlideCraft.

## How to recognise it

A ZIP archive whose first entry is called `mimetype`, is not packed, and holds `application/vnd.storyteller.deckcraft+zip`. Older files have `slidecraft` in its place.

## Versions and variants

Only version 1 exists so far. Fields that a program does not know are skipped.

## What opens it

| Program | What it does |
|---|---|
| [DeckCraft](https://github.com/storytold/deckcraft) (Rust) | reads and writes; public source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The shared library for DeckCraft files](https://github.com/storytold/craft-libs/blob/1fd98a766da9e9006a2068046a531899a016e1cc/crates/deckcraft-format/src/lib.rs): entries, names, packing and limits. The repository has instructions for AI assistants (`CLAUDE.md`, `AGENTS.md`), and some commits are marked as written with one.
- [How numbers and gaps in the JSON are read](https://github.com/storytold/craft-libs/blob/1fd98a766da9e9006a2068046a531899a016e1cc/crates/deckcraft-format/src/manifest.rs)
- [DeckCraft's reader and writer](https://github.com/storytold/deckcraft/blob/553cbd8289f469733ff64d80eb17e0f3e1797b9f/crates/format/src/lib.rs)
- [DeckCraft's presentation](https://github.com/storytold/deckcraft/blob/553cbd8289f469733ff64d80eb17e0f3e1797b9f/crates/model/src/lib.rs): every field.

## Samples

None recorded yet.

## Original software

- [DeckCraft on GitHub](https://github.com/storytold/deckcraft), Apache licence.

## Related formats

- [Pictures in PowerPoint files](../p/powerpoint-embedded-images.md), [Keynote](../k/keynote-presentation.md): other presentation programs.
- [DesignCraft document](../d/designcraft.md), [FigCraft file](../f/figcraft.md): by the same makers.

## Technical specification

**Entries of the archive**, in this order:

| Entry | Content |
|---|---|
| `mimetype` | the file type, not packed |
| `presentation.json` | `format`, `version`, `generator` (the program that wrote the file) and `presentation` |
| `media/<number>` | a picture, film or sound |
| `chart-parts/<number>` | data that belong to a chart |

JPEG, PNG, films, MP3 and MP4 sounds and ZIP files are stored as they are; everything else is packed.

**Presentation.** The size of the slides, the slides, masters, sections, own shows, text styles, the list of media, fonts and table styles.

**Slide.** The layout, the shapes, the background, the transition, animations, notes and comments.

**Shape.** Its kind is a drawn shape, a picture, a group, a connecting line, a table, a chart, a film or sound, ink strokes or a 3D model. Parts taken over from another file that the program does not understand are kept as XML with a picture that shows them.

Numbers that are not finite are written as 0; older files have `null` there. The reader takes at most 2 GB for one entry, 4 GB for all media and 100,000 of them.

## Open questions and notes

- The program is from 2026 and still changing, so the fields may change too.

## Sources

- [The shared library for DeckCraft files](https://github.com/storytold/craft-libs/blob/1fd98a766da9e9006a2068046a531899a016e1cc/crates/deckcraft-format/src/lib.rs)
- [How numbers and gaps in the JSON are read](https://github.com/storytold/craft-libs/blob/1fd98a766da9e9006a2068046a531899a016e1cc/crates/deckcraft-format/src/manifest.rs)
- [DeckCraft's reader and writer](https://github.com/storytold/deckcraft/blob/553cbd8289f469733ff64d80eb17e0f3e1797b9f/crates/format/src/lib.rs)
- [DeckCraft's presentation](https://github.com/storytold/deckcraft/blob/553cbd8289f469733ff64d80eb17e0f3e1797b9f/crates/model/src/lib.rs)
