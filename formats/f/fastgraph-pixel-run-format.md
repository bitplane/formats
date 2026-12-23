---
id: fastgraph-pixel-run-format
name: "Fastgraph Pixel Run Format"
also_known_as: []
kinds: ["raster"]
extensions: ["spr", "ppr", "prf"]
mime_types: []
platforms: []
developers: []
first_released: "<=1991"
date_basis: "sourced"
registry_ids:
  just_solve: "Fastgraph Pixel Run Format"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["fastgraphPRF"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Fastgraph Pixel Run Format

Fastgraph Pixel Run Format and Fastgraph Packed Pixel Run Format are raster graphics formats associated with the Fastgraph and Fastgraph/Light graphics toolkits from Ted Gruber Software. In this article, we'll use the abbreviation PRF to refer to the formats.

## How to recognise it

There's no good way to identify an SPR or PPR file based on its contents.

However, there is a profile of SPR, apparently associated with IMPROCES, which starts with a 16-byte signature: (hex) bytes `46 00 41 00 53 00 54 00 47 00 52 00 41 00 46 00`.

There is also an identifiable profile of PPR used by [Young Picasso](../y/young-picasso.md).

Names other tools give it: `Fastgraph Pixel Run Format bitmap`, `deark: fastgraph_spr`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark (fastgraph_spr module) | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- Fastgraph/Light [1991-05-31]: [part 1](http://cd.textfiles.com/swextrav1993/disk1/grprogs/fgl10_a.zip), [2](http://cd.textfiles.com/wextrav1993/disk1/grprogs/fgl10_b.zip), [3](http://cd.textfiles.com/swextrav1993/disk1/grprogs/fgl10_c.zip)
- Fastgraph/Light [1991-10-05]: [part 1](http://cd.textfiles.com/swextrav1993/disk1/grprogs/fgl105a.zip), [2](http://cd.textfiles.com/swextrav1993/disk1/grprogs/fgl105b.zip), [3](http://cd.textfiles.com/swextrav1993/disk1/grprogs/fgl105c.zip)
- IMPROCES (v2.0+) - Image processing software for DOS that supports PRF
  - [v2.0](http://cd.textfiles.com/swextrav1993/disk1/grprogs/improc20.zip)
  - [v2.1](http://cd.textfiles.com/swextrav1993/disk1/grprogs/improc21.zip)
  - [v2.2](http://cd.textfiles.com/daytime/020a/improc22.zip)
  - [v2.3](http://cd.textfiles.com/swextrav1993/disk1/grprogs/improc23.zip)
  - [v2.4](http://cd.textfiles.com/swextrav1993/disk1/grprogs/improc24.zip)
  - [v3.0](http://cd.textfiles.com/nightowl/nopv06/020A/IMPROC30.ZIP)
  - [v3.1](http://cd.textfiles.com//eagleeye/GRAF_APP/IMPROC31.ZIP)
  - [v3.2](http://cd.textfiles.com/simtel0692/MSDOS/GRAPHICS/IMPROC32.ZIP)
  - [v4.0](http://cd.textfiles.com/smsharew2/GRAPHICS/IMPROC40.ZIP)
  - [v4.1](http://cd.textfiles.com/somuch/smsharew3/GRAPHICS/IMPROC41.ZIP)
  - [v4.2](http://cd.textfiles.com/simtel/simtel20/MSDOS/GRAPHICS/IMPROC42.ZIP)
  - [improces.exe](http://cd.textfiles.com/swextrav1993/disk1/grprogs/improces.exe) - Original version? (For reference; does not support PRF.)
- [deark](https://entropymine.com/deark/)

## Documentation

### More links

- [Fastgraph website](http://www.fastgraph.com/)

## Samples

- [fgl105c.zip](http://cd.textfiles.com/swextrav1993/disk1/grprogs/fgl105c.zip) → CORAL.*
- [fgdemo10.zip](http://cd.textfiles.com/swextrav1993/disk1/grprogs/fgdemo10.zip) → CASINO.PPR
- [fg_xmas.zip](http://cd.textfiles.com/swextrav1993/disk1/grprogs/fg_xmas.zip) → XMAS.PPR
- [ADDALOTM.ZIP](http://cd.textfiles.com/simtel/simtel0595/DISC1/EDUCATIN/ADDALOTM.ZIP) → ADDALOTM.002 ([LHA/LHarc self-extracting archive](https://fileformats.archiveteam.org/wiki/LHA/LHarc_self-extracting_archive)) → *.prf
- [dexvert samples: fastgraphPRF](https://sembiance.com/fileFormatSamples/image/fastgraphPRF/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Discussion

The preferred filename extensions seem to be .SPR (probably for Standard Pixel Run) and .PPR, though others are also used.

Though the product is named "Fastgraph", some filenames use the string "FASTGRAF".

PRF is mainly for programmers. The Fastgraph package does include some DOS utilities (SNAPSHOT.EXE, CLIP.EXE, etc.) that use it.

### Format details

The PRF formats are [raw bitmap](../r/raw-bitmap.md) formats, albeit compressed. They generally require external information in order to decode them usefully. The entire file consists of compressed image data. The rows are ordered from bottom up.

It is possible for an encoder to make a file more portable by stashing extra data in it, using run counts of 0.

Pixel Run Format: 8 bits per pixel. The file consists of pairs of bytes. The first byte of a pair is the color value, and the second is the repeat count.

Packed Pixel Run Format: 4 bits per pixel. The file consists of triplets of bytes. The first byte of three contains two color values, the second is the repeat count for one of the colors, and the third is the repeat count for the other color.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Fastgraph_Pixel_Run_Format>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Fastgraph_Pixel_Run_Format), CC0
- [dexvert: `src/format/image/fastgraphPRF.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/fastgraphPRF.js)
