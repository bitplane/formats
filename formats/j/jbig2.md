---
id: jbig2
name: "JBIG2"
also_known_as: ["T.88", "ISO/IEC 14492"]
kinds: ["raster"]
extensions: ["jb2", "jbig2"]
mime_types: []
platforms: []
developers: ["Joint Bi-level Image Experts Group"]
first_released: "2000"
date_basis: "sourced"
registry_ids:
  just_solve: "JBIG2"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["jbig2"]
opened_by: "open tool"
status: researched
needs: []
---

# JBIG2

JBIG2 is a [patent-encumbered](https://fileformats.archiveteam.org/wiki/Patents) standard for lossy and lossless compression of bi-level images.

A JBIG2 codestream may appear in a file by itself, or embedded in another format such as [PDF](https://fileformats.archiveteam.org/wiki/PDF).

## How to recognise it

JBIG2 files begin with an 8-byte signature: `97 4A 42 32 0D 0A 1A 0A`.

Names other tools give it: `JBIG2 bitmap`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| T.88 | February 2000 | First edition | [ITU](https://www.itu.int/rec/T-REC-T.88/en) |
| Amendment 1 | June 2003 | About encoders; an erratum followed in December 2004 | [ITU](https://www.itu.int/rec/T-REC-T.88/en) |
| Amendment 2 | June 2003 | Not described on the ITU list | [ITU](https://www.itu.int/rec/T-REC-T.88/en) |
| Amendment 3 | May 2011 | Not described on the ITU list | [ITU](https://www.itu.int/rec/T-REC-T.88/en) |
| T.88 | August 2018 | Second edition, in force | [ITU](https://www.itu.int/rec/T-REC-T.88/en) |

A PDF holds a JBIG2 stream without the file header, sometimes split into a shared "global" part and one part per page. PDF has allowed it since version 1.4 ([jbig2dec](https://raw.githubusercontent.com/ArtifexSoftware/jbig2dec/master/README)).

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture: through a JBIG2 library |
| XnView | needs a closed or Windows-only part |
| [jbig2dec](https://jbig2dec.com/) (C, Artifex, used by Ghostscript) | decodes the picture: files, and the separate global and page streams of a PDF. Its own README calls it "only partially functional". Reads only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ITU-T Rec. T.88](https://www.itu.int/rec/T-REC-T.88/en), all editions

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/JBIG2)
- [Xerox scanners/photocopiers randomly alter numbers in scanned documents](http://www.dkriesel.com/en/blog/2013/0802_xerox-workcentres_are_switching_written_numbers_when_scanning)

## Samples

- [dexvert samples: jbig2](https://sembiance.com/fileFormatSamples/image/jbig2/)
- [Ghostscript's JBIG2 test files](https://git.ghostscript.com/?p=tests.git;a=tree;f=jbig2)

## Original software

None recorded yet.

## Related formats

- [JBIG](../j/jbig.md) (predecessor format)

## Technical specification

From the [Wikipedia article](https://en.wikipedia.org/wiki/JBIG2), not the standard itself:

- A page is divided into text, halftone and generic regions, each coded in its own way.
- Text regions use a dictionary of letter shapes and list which shape goes where. An encoder may also store the small differences from the dictionary shape ("refinement").
- Halftone regions can be stored as a grey picture whose values pick from a dictionary of small dot patterns.
- Data is compressed with Huffman codes or with the MQ arithmetic coder, which JPEG 2000 also uses.
- Lossy encoders may treat similar letters as the same shape. Badly done, this swaps characters, as happened with some Xerox machines.

## Open questions and notes

- The standard itself was not opened in this pass, so the segment layout is not described here.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/JBIG2>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/JBIG2), CC0
- [wuimg: `FORMATS.txt`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/FORMATS.txt)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 221
- [ITU-T T.88 edition list](https://www.itu.int/rec/T-REC-T.88/en)
- [jbig2dec README](https://raw.githubusercontent.com/ArtifexSoftware/jbig2dec/master/README)
- <https://en.wikipedia.org/wiki/JBIG2>
