---
id: affinity-designer
name: "Affinity Designer"
also_known_as: []
kinds: ["vector"]
extensions: ["afdesign", "aftemplate"]
mime_types: []
platforms: []
developers: []
first_released: "2014"
date_basis: "sourced"
registry_ids:
  just_solve: "Affinity Designer"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: draft
needs: ["versions", "specification", "samples", "reverse engineering"]
---

# Affinity Designer

Affinity Designer is vector design software released by the UK software company Serif. The Affinity products Designer, [Publisher](https://fileformats.archiveteam.org/wiki/Affinity_Publisher) and [Photo](../a/affinity-photo.md) replaced earlier Serif products like [DrawPlus](../d/drawplus.md), [PagePlus](https://fileformats.archiveteam.org/wiki/Serif_PagePlus), and [PhotoPlus](https://fileformats.archiveteam.org/wiki/Serif_PhotoPlus). (source: <https://en.wikipedia.org/wiki/Affinity_Designer)> Originally released in October 2014 as a Macintosh only software (source: <https://web.archive.org/web/20160711055342/http://www.serif.com/company/aboutus)>, it was later released for Windows as well. (source: <https://web.archive.org/web/20160618045330/http://press.affinity.serif.com/pressreleases/affinity-applications-are-coming-to-windows-1428108)>

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| PhotoCraft (open source, Rust) | partial: opens .afdesign read only with artboards, layers, vectors, text and images; effects are not supported |
| afread / AFDesignLoad | preview only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

- Affinity Designer; Windows, macOS; current program; trial terms not stated
- Best starting point available: a program that writes it

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format Identification

All Affinity software uses a proprietary file format. (source: <https://forum.affinity.serif.com/index.php?/topic/31716-file-format-specification/)>

They all appear to contain hex values "`00FF4B41`" for the first 4 bytes.

### Software & Samples

- [Serif AffinityDesigner Website](https://affinity.serif.com/en-us/designer/)
- [Affinity reader](https://github.com/VMDevCpp/afread)
- [Affinity Designer loader & Samples](https://github.com/NickBeeuwsaert/AFDesignLoad)

## Open questions and notes

- Other work: PNGCrushCS open issue #897 (Affinity Photo / Designer / Publisher documents)

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Affinity_Designer>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Affinity_Designer), CC0
- <https://github.com/storytold/photocraft>
- <https://github.com/VMDevCpp/afread>
