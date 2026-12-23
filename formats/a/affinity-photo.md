---
id: affinity-photo
name: "Affinity Photo"
also_known_as: []
kinds: ["raster"]
extensions: ["afphoto", "aftemplate", "af"]
mime_types: []
platforms: ["macOS", "Windows", "iPadOS"]
developers: ["Serif", "Canva"]
first_released: "2015"
date_basis: "sourced"
registry_ids:
  just_solve: "Affinity Photo"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["specification", "samples"]
---

# Affinity Photo

The picture format of Affinity Photo, a photo editor from Serif that replaced its PhotoPlus. It keeps layers, masks and adjustments. [Affinity Designer](../a/affinity-designer.md) and Affinity Publisher use the same kind of file.

## How to recognise it

The file begins `00 FF 4B 41` and has `23 49 6E 66` (`#Inf`) at offset 12.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Affinity Photo 1.3.1 | 9 July 2015 | First full release, macOS; a test version came out in February 2015 | [Wikipedia](https://en.wikipedia.org/wiki/Affinity_Photo) |
| Affinity 3 | 2025 | One program replaces Photo, Designer and Publisher, and `.af` replaces their extensions | [XnView forum](https://newsgroup.xnview.com/viewtopic.php?p=209818) |

## What opens it

| Program | What it does |
|---|---|
| Affinity (closed) | the original program |
| PhotoCraft (open source, Rust) | reads the files with layers, text, pictures and masks as 8-bit RGB; leaves out effects, adjustment layers and live filters, and says so; no writing |
| afread (C++, MIT, 2020) | turns the document into JSON; also has example programs for layers and pixels |

Without these, the small PNG preview inside the file can still be shown.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PhotoCraft: Affinity documents](https://raw.githubusercontent.com/storytold/photocraft/main/book/src/formats/affinity.md)
- [afread source](https://github.com/VMDevCpp/afread)

## Samples

None recorded yet.

## Original software

- Affinity Photo; Windows, macOS; current program; trial terms not stated

## Related formats

- [Affinity Designer](../a/affinity-designer.md): the same container and signature; what is known of the layout is there

## Technical specification

See [Affinity Designer](../a/affinity-designer.md). Serif has not published the format.

## Open questions and notes

- Other work: PNGCrushCS open issue #897 (Affinity Photo / Designer / Publisher documents)

## Sources

- Date: [Wikipedia: Affinity Photo](https://en.wikipedia.org/wiki/Affinity_Photo)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Affinity_Photo), CC0
- [PhotoCraft: Affinity documents](https://raw.githubusercontent.com/storytold/photocraft/main/book/src/formats/affinity.md)
- [afread](https://raw.githubusercontent.com/VMDevCpp/afread/master/README.md)
- [XnView forum: Affinity's new format](https://newsgroup.xnview.com/viewtopic.php?p=209818)
- [TrID definitions](https://mark0.net/soft-trid-e.html): the `Affinity` entries
