---
id: affinity
name: "Affinity documents"
also_known_as: ["Affinity Designer", "Affinity Photo", "Affinity Publisher"]
kinds: ["raster", "vector"]
extensions: ["af", "afdesign", "afphoto", "afpub", "aftemplate", "afpackage"]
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

# Affinity documents

The documents of three programs by Serif: Affinity Designer for drawings, Affinity Photo for photos and Affinity Publisher for page layout. They keep layers, masks and adjustments, and all use the same kind of file. Designer replaced [DrawPlus](../d/drawplus.md), and Photo replaced [PhotoPlus](../s/serif-photoplus.md). Since 2025 there is one program, Affinity, with one extension.

## How to recognise it

The file begins `00 FF 4B 41` and has `23 49 6E 66` (`#Inf`) at offset 12. TrID's definitions match this for `.afdesign`, `.afphoto` and the newer `.af`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Affinity Designer 1.0 | 2 October 2014 | First release, macOS only; Windows from November 2016 | [Wikipedia](https://en.wikipedia.org/wiki/Affinity_Designer) |
| Designer 1.2 to 1.7 | 2015 to 2019 | Artboards (1.4), symbols (1.5) and other features; no list of file changes was found | [Wikipedia](https://en.wikipedia.org/wiki/Affinity_Designer) |
| Affinity Photo 1.3.1 | 9 July 2015 | First full release, macOS; a test version came out in February 2015 | [Wikipedia](https://en.wikipedia.org/wiki/Affinity_Photo) |
| Affinity 3 | 2025 | One program replaces Designer, Photo and Publisher, and one extension, `.af`, replaces theirs | [XnView forum](https://newsgroup.xnview.com/viewtopic.php?p=209818), [Wikipedia](https://en.wikipedia.org/wiki/Affinity_Designer) |

### Packages

Affinity Publisher can put a document and everything it needs in one folder, to pass it on. The folder has a file with the ending `.afpackage` and two more folders, `Fonts` and `Images`. The package can be opened like a document, but changes to it have to be saved as an `.afpub` file or by making the package again. This comes from the maker's help on [making](https://affinity.help/publisher2ipad/en-US.lproj/pages/Publishing/creatingPackages.html), [opening](https://affinity.help/publisher2ipad/en-US.lproj/pages/Publishing/openingPackages.html) and [saving](https://affinity.help/publisher2ipad/en-US.lproj/pages/Publishing/resavingPackages.html) packages.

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
- [Affinity forum: file format specification](https://forum.affinity.serif.com/index.php?/topic/31716-file-format-specification/)
- Affinity Publisher's help on packages: [making](https://affinity.help/publisher2ipad/en-US.lproj/pages/Publishing/creatingPackages.html), [opening](https://affinity.help/publisher2ipad/en-US.lproj/pages/Publishing/openingPackages.html) and [saving again](https://affinity.help/publisher2ipad/en-US.lproj/pages/Publishing/resavingPackages.html)

## Samples

- [AFDesignLoad test files](https://github.com/NickBeeuwsaert/AFDesignLoad/tree/a18dd50a7079fb861a28835eeefa0d015f03f4a1/testDesigns): small `.afdesign` drawings

## Original software

- Affinity Designer; Windows, macOS; current program; trial terms not stated
- Affinity Photo; Windows, macOS; current program; trial terms not stated

## Related formats

- [DrawPlus](../d/drawplus.md): Serif's earlier drawing program

## Technical specification

Serif has not published the format; its staff wrote [on the forum](https://forum.affinity.serif.com/index.php?/topic/31716-file-format-specification/) that there are no plans to. AFDesignLoad's notes describe a container with a file table: each entry has an offset, a packed and an unpacked length, a date and a name. TrID finds a main part called `doc.dat` and an embedded PNG. The document is a tree of fields with four-letter names such as `Root`, `Node`, `Rect`, `Opac` and `Blnd`.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia: Affinity Designer](https://en.wikipedia.org/wiki/Affinity_Designer)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Affinity_Designer), CC0
- [PhotoCraft: Affinity documents](https://raw.githubusercontent.com/storytold/photocraft/main/book/src/formats/affinity.md)
- [afread](https://raw.githubusercontent.com/VMDevCpp/afread/master/README.md)
- [AFDesignLoad: notes](https://raw.githubusercontent.com/NickBeeuwsaert/AFDesignLoad/master/doc/source/affinity.rst) and [`AFDoc.py`](https://raw.githubusercontent.com/NickBeeuwsaert/AFDesignLoad/master/affinity/AFDoc.py)
- [XnView forum: Affinity's new format](https://newsgroup.xnview.com/viewtopic.php?p=209818)
- [TrID definitions](https://mark0.net/soft-trid-e.html): the `Affinity` entries
- Date of Affinity Photo: [Wikipedia: Affinity Photo](https://en.wikipedia.org/wiki/Affinity_Photo)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Affinity_Photo), CC0
- Affinity Publisher's help: [making](https://affinity.help/publisher2ipad/en-US.lproj/pages/Publishing/creatingPackages.html), [opening](https://affinity.help/publisher2ipad/en-US.lproj/pages/Publishing/openingPackages.html) and [saving](https://affinity.help/publisher2ipad/en-US.lproj/pages/Publishing/resavingPackages.html) packages
