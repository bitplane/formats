---
id: ripscrip
name: "RIPscrip"
also_known_as: []
kinds: ["vector"]
extensions: ["rip"]
mime_types: []
platforms: []
developers: []
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: "RIPscrip"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["ripScrip"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# RIPscrip

RIPscrip (or RIPscript) was one of several attempts during the BBS era of the 1980s and 1990s to introduce a standard for text-based transmission of screen layouts in text or graphic mode. Its approach was similar to that used later for [SVG](https://fileformats.archiveteam.org/wiki/SVG), but at the time (the early 1990s, late in the BBS era) RIPscrip didn't catch on because people were moving to higher-resolution graphic screens instead of text-based graphics, and the Internet instead of BBSs. [HTML](https://fileformats.archiveteam.org/wiki/HTML) and inline graphics took over the function of transmitting layouts.

The Searchlight BBS software supported RIPscrip natively, and would send it to callers with terminal programs (such as RipTerm) that support it.

See also [RIPscrip Icon](../r/ripscrip-icon.md).

## How to recognise it

Names other tools give it: `RIPscript`, `ANSI escape sequence text`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| vibe2svg (AI-written decoder in dexvert) | decodes the picture |
| abydosconvert | decodes the picture: marked "Yes" on its own list |
| pabloDraw | decodes the picture: calls itself a RIPscrip editor and viewer |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [RIPtermJS](https://github.com/cgorringe/RIPtermJS)
- [PabloDraw](http://picoe.ca/products/pablodraw/)

## Documentation

### More links

- [BBS Documentary page on RIPscrip](http://www.bbsdocumentary.com/library/PROGRAMS/GRAPHICS/RIPSCRIPT/)
- [Wikipedia page on RIPscrip](https://en.wikipedia.org/wiki/Remote_Imaging_Protocol)

## Samples

- [Sample collection (1993)](http://www.bbsdocumentary.com/library/PROGRAMS/GRAPHICS/RIPSCRIPT/somerips.zip)
- [More samples](http://www.bbsdocumentary.com/library/PROGRAMS/GRAPHICS/RIPSCRIPT/ripple.zip)
- [dexvert samples: ripScrip](https://sembiance.com/fileFormatSamples/image/ripScrip/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format info

- [RIPscrip specs v1.52 (1993-04)](http://www.bbsdocumentary.com/library/PROGRAMS/GRAPHICS/RIPSCRIPT/ripspecs.zip)
- [RIPscrip specs v1.53.00 (1993-05-12)](http://www.bbsdocumentary.com/library/PROGRAMS/GRAPHICS/RIPSCRIPT/ripspec.zip)
- [RIPscrip specs v1.54](http://www.bbsdocumentary.com/library/PROGRAMS/GRAPHICS/RIPSCRIPT/ripsc154.zip)
- [RIPscrip 3.0 Technical White Paper (1996-12-06)](http://www.bbsdocumentary.com/library/PROGRAMS/GRAPHICS/RIPSCRIPT/whitepap.htm)

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/RIPscrip>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/RIPscrip), CC0
- [dexvert: `src/format/image/ripScrip.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/ripScrip.js)
- [abydos' format list](http://snisurset.net/code/abydos/)
- <https://github.com/cwensley/pablodraw>
