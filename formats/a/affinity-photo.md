---
id: affinity-photo
name: "Affinity Photo"
also_known_as: []
kinds: ["raster"]
extensions: ["afphoto", "aftemplate"]
mime_types: []
platforms: []
developers: []
first_released: "2015"
date_basis: "sourced"
registry_ids:
  just_solve: "Affinity Photo"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: draft
needs: ["versions", "specification", "samples", "reverse engineering"]
---

# Affinity Photo

Affinity Photo is raster image editing software released by the UK software company Serif. The Affinity products [Designer](../a/affinity-designer.md), [Publisher](https://fileformats.archiveteam.org/wiki/Affinity_Publisher) and Photo replaced earlier Serif products like [DrawPlus](../d/drawplus.md), [PagePlus](https://fileformats.archiveteam.org/wiki/Serif_PagePlus), and [PhotoPlus](https://fileformats.archiveteam.org/wiki/Serif_PhotoPlus). (source: <https://en.wikipedia.org/wiki/Affinity_Photo)> Originally released in July 2015 as a Macintosh only software (source: <https://web.archive.org/web/20150212061152/https://affinity.serif.com/en-gb/photo/)>, it was later released for Windows as well. (source: <https://web.archive.org/web/20160618045330/http://press.affinity.serif.com/pressreleases/affinity-applications-are-coming-to-windows-1428108)>

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| PhotoCraft (open source, Rust) | partial: opens .afphoto read only with layers, vectors, text, images and masks; effects and adjustments are not supported |
| afread | preview only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

- Affinity Photo; Windows, macOS; current program; trial terms not stated
- Where: no copy found by title on archive.org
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

- [Serif AffinityPhoto Website](https://affinity.serif.com/en-us/photo/)
- [Affinity reader](https://github.com/VMDevCpp/afread)
- [Affinity Designer loader & Samples](https://github.com/NickBeeuwsaert/AFDesignLoad)

## Open questions and notes

- Other work: PNGCrushCS open issue #897 (Affinity Photo / Designer / Publisher documents)

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Affinity_Photo>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Affinity_Photo), CC0
- <https://github.com/storytold/photocraft>
- <https://github.com/VMDevCpp/afread>
- data/p3/obtain/hits.json
