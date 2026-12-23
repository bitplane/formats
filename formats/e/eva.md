---
id: eva
name: "EVA"
also_known_as: []
kinds: ["vector"]
extensions: ["eva"]
mime_types: []
platforms: ["Windows"]
developers: ["Sharp Corporation"]
first_released: "1996"
date_basis: "sourced"
registry_ids:
  just_solve: "EVA"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["specification", "reverse engineering"]
---

# EVA

EVA (Extended Vector Animation) is an animated vector graphics format developed by Sharp Corporation. It may have been used mainly in Japan. It is associated with a product called EVA Animator.

## How to recognise it

EVA files apparently begin with `'#' 0x0a 'E' 'V' 'A'`.

## Versions and variants

None were found.

## What opens it

No open reader for the full picture was found.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

| Program | What it does |
|---|---|
| Sharp evaView 1.6 (Windows, closed) | shows the animation; ended in January 2016 |

## Documentation

- [EVA file structure](https://difc.sourceforge.io/eva/struct.htm), worked out by an outside author: describes many of the blocks
- [EVA Animator Plaza](http://www.sharp.co.jp/sc/excite/evademo/evahome.htm), Sharp

## Samples

- [eva12.eva](http://www.sharp.co.jp/sc/excite/evademo/gallery/sample/eva/eva12.eva), [img1a.eva](http://www.sharp.co.jp/sc/excite/evademo/soft/sample/eva/img1a.eva), [img3a.eva](http://www.sharp.co.jp/sc/excite/evademo/soft/sample/eva/img3a.eva), Sharp (addresses from the ArchiveTeam wiki)

## Original software

- evaView 1.6; Windows 32-bit; viewer; the format owner's own
- Where: said to be downloadable from the Wayback copy of Sharp's page
- Best starting point available: only a viewer or converter
- Remark: said to be on the archived copy of Sharp's page

## Related formats

None recorded yet.

## Technical specification

From the outside author's notes: a file starts with `#`, the length of a name and the maker's name, and ends with `FF FF`. In between are blocks that begin with a letter. They set colours for lines and fills, draw lines and polygons, and hold or name pictures. Numbers can be big-endian.

## Open questions and notes

- Wikipedia's article on the format no longer exists
- Other work: PNGCrushCS open issue #919

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/EVA>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/EVA), CC0
- <https://difc.sourceforge.io/eva/index.htm>
- <https://difc.sourceforge.io/eva/struct.htm>
- [EVA file structure](https://difc.sourceforge.io/eva/struct.htm)
