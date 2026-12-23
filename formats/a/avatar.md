---
id: avatar
name: "AVATAR"
also_known_as: []
kinds: ["text or character art"]
extensions: ["avt"]
mime_types: []
platforms: []
developers: []
first_released: "~1988"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "AVATAR"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["avatar"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# AVATAR

AVATAR (Advanced Video Attribute Terminal Assembler and Recreator) is a set of control codes for specifying such things as color changes, part-screen scrolling, and pattern compression in text to be displayed on a terminal, similar in concept to the [ANSI codes](https://fileformats.archiveteam.org/wiki/ANSI_escape_code), but somewhat more compact. They were introduced in the [Opus-CBCS](https://fileformats.archiveteam.org/wiki/Opus-CBCS) bulletin board system software (as a subset of its [Opus Embedded Commands](https://fileformats.archiveteam.org/wiki/Opus_Embedded_Commands)), and later standardized in FidoNet protocol documents. This system got some use in BBSs, but didn't reach the degree of popularity of ANSI.

Files sometimes were stored with .avt extensions, but could be found in other extensions (including .bbs) when used in conjunction with a BBS.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture: marked "Yes" on its own list, as level 0 (AVT/0) |
| textmode2png | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/Advanced_Video_Attribute_Terminal_Assembler_and_Recreator)

## Samples

- [dexvert samples: avatar](https://sembiance.com/fileFormatSamples/image/avatar/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Standards

- [FSC-0025: AVATAR standard](http://www.ftsc.org/docs/fsc-0025.001)
- [FSC-0037: Extensions to AVATAR standard (AVT/0)](http://www.ftsc.org/docs/fsc-0037.001)

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/AVATAR), CC0
- [abydos' format list](http://snisurset.net/code/abydos/)
- [dexvert: `src/format/image/avatar.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/avatar.js)
