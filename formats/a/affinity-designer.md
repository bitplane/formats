---
id: affinity-designer
name: "Affinity Designer"
also_known_as: []
kinds: ["vector"]
extensions: ["afdesign", "aftemplate", "af"]
mime_types: []
platforms: ["macOS", "Windows", "iPadOS"]
developers: ["Serif", "Canva"]
first_released: "2014"
date_basis: "sourced"
registry_ids:
  just_solve: "Affinity Designer"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["specification", "samples"]
---

# Affinity Designer

The drawing format of Affinity Designer, a vector drawing program from Serif that replaced its [DrawPlus](../d/drawplus.md). [Affinity Photo](../a/affinity-photo.md) and Affinity Publisher use the same kind of file under other extensions.

## How to recognise it

The file begins `00 FF 4B 41` and has `23 49 6E 66` (`#Inf`) at offset 12. TrID's definitions match this for `.afdesign`, `.afphoto` and the newer `.af`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Affinity Designer 1.0 | 2 October 2014 | First release, macOS only; Windows from November 2016 | [Wikipedia](https://en.wikipedia.org/wiki/Affinity_Designer) |
| 1.2 to 1.7 | 2015 to 2019 | Artboards (1.4), symbols (1.5) and other features; no list of file changes was found | [Wikipedia](https://en.wikipedia.org/wiki/Affinity_Designer) |
| Affinity 3 | 2025 | One program replaces Designer, Photo and Publisher, and one extension, `.af`, replaces theirs | [XnView forum](https://newsgroup.xnview.com/viewtopic.php?p=209818), [Wikipedia](https://en.wikipedia.org/wiki/Affinity_Designer) |

## What opens it

| Program | What it does |
|---|---|
| Affinity (closed) | the original program |
| PhotoCraft (open source, Rust) | reads `.af`, `.afdesign`, `.afphoto` and `.afpub` with layers, shapes, text, pictures, masks and artboards; lists what it leaves out, such as effects and adjustments; turns CMYK and Lab into RGB; no writing |
| afread (C++, MIT, 2020) | turns the document into JSON; also has example programs for layers and pixels |
| AFDesignLoad (Python) | loads the header, the list of parts and the layers; unfinished, by its own notes |

Without these, the small PNG preview inside the file can still be shown.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PhotoCraft: Affinity documents](https://raw.githubusercontent.com/storytold/photocraft/main/book/src/formats/affinity.md)
- [AFDesignLoad notes](https://raw.githubusercontent.com/NickBeeuwsaert/AFDesignLoad/master/doc/source/affinity.rst)
- [afread source](https://github.com/VMDevCpp/afread)

## Samples

- [AFDesignLoad test files](https://github.com/NickBeeuwsaert/AFDesignLoad/tree/master/testDesigns): small `.afdesign` drawings

## Original software

- Affinity Designer; Windows, macOS; current program; trial terms not stated

## Related formats

- [Affinity Photo](../a/affinity-photo.md): the same container and signature
- [DrawPlus](../d/drawplus.md): Serif's earlier drawing program

## Technical specification

Serif has not published the format. AFDesignLoad's notes describe a container with a file table: each entry has an offset, a packed and an unpacked length, a date and a name. TrID finds a main part called `doc.dat` and an embedded PNG. The document is a tree of fields with four-letter names such as `Root`, `Node`, `Rect`, `Opac` and `Blnd`.

## Open questions and notes

- Other work: PNGCrushCS open issue #897 (Affinity Photo / Designer / Publisher documents)
- The survey said nothing opens the files. PhotoCraft now reads them in full, by its own notes.

## Sources

- Date: [Wikipedia: Affinity Designer](https://en.wikipedia.org/wiki/Affinity_Designer)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Affinity_Designer), CC0
- [PhotoCraft: Affinity documents](https://raw.githubusercontent.com/storytold/photocraft/main/book/src/formats/affinity.md)
- [afread](https://raw.githubusercontent.com/VMDevCpp/afread/master/README.md)
- [AFDesignLoad: notes](https://raw.githubusercontent.com/NickBeeuwsaert/AFDesignLoad/master/doc/source/affinity.rst) and [`AFDoc.py`](https://raw.githubusercontent.com/NickBeeuwsaert/AFDesignLoad/master/affinity/AFDoc.py)
- [XnView forum: Affinity's new format](https://newsgroup.xnview.com/viewtopic.php?p=209818)
- [TrID definitions](https://mark0.net/soft-trid-e.html): the `Affinity` entries
