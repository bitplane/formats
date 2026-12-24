---
id: xbin
name: "XBIN"
also_known_as: []
kinds: ["text or character art"]
extensions: ["xb"]
mime_types: []
platforms: []
developers: ["ACiD Productions"]
first_released: "1996"
date_basis: "sourced"
registry_ids:
  just_solve: "XBIN"
  pronom: ["fmt/1612"]
  wikidata: []
  loc: []
  dexvert: ["xb"]
opened_by: "open tool"
status: researched
needs: []
---

# XBIN

XBIN (eXtended BIN) is a character graphics format. Its purpose is similar to that of [ANSI Art](../a/ansi-art.md). It was designed to be a successor to [BIN](../b/bin-binary-text.md) format. It uses a specialized [RLE](https://fileformats.archiveteam.org/wiki/Run-length_encoding) compression algorithm.

It is closely tied to the capabilities of the text modes of VGA graphics cards. The font can be customized. Though limited to 16 colors, a custom palette can be used.

## How to recognise it

Files begin with `'X' 'B' 'I' 'N' 0x1A`.

Names other tools give it: `XBIN image`, `eXtended BINary text (XBIN) (xbin)`, `deark: xbin`.

## Versions and variants

None recorded. PRONOM has it as [fmt/1612](https://pronom.nationalarchives.gov.uk/fmt/1612).

## What opens it

| Program | What it does |
|---|---|
| ffmpeg | decodes the picture |
| ansilove | decodes the picture |
| abydosconvert | decodes the picture |
| deark | decodes the picture: own font, palette and compression; 512-character fonts refused |
| textmode2png | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [ACiD View](http://sourceforge.net/projects/acidview6-win32/): Viewer for Windows
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor) Free Viewer / Converter for Windows

See also [ANSI Art](../a/ansi-art.md).

## Documentation

- [eXtended BIN Format specification](http://www.acid.org/images/0896/XBIN.TXT)
  - [acdu0896.zip](http://cd.textfiles.com/darkdomain/artpacks/1996/acdu0896.zip) → XBIN.TXT
- [XBin Specifications](http://web.archive.org/web/20120204063040/http://www.acid.org/info/xbin/x_spec.htm) (from archive.org)

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/XBin)

## Samples

- [acdu0896.zip](http://cd.textfiles.com/darkdomain/artpacks/1996/acdu0896.zip) → *.XB
- [blocktronics_block_to_the_future.zip](http://www.blocktronics.org/downloads/artpacks/blocktronics_block_to_the_future.zip) → *.xb
- [dexvert samples: xb](https://sembiance.com/fileFormatSamples/image/xb/)

## Original software

None recorded yet.

## Related formats

- [BIN](../b/bin-binary-text.md): the older format without a header
- [ANSI art](../a/ansi-art.md)
- [TUNDRA](../t/tundra.md)

## Technical specification

Low byte first. The header has 11 bytes: the signature (5 bytes), the width and the height in characters (2 bytes each), the height of a character in pixels (1), and flags (1): bit 0 there is a palette, bit 1 a font, bit 2 the picture is packed, bit 3 characters don't blink and have 16 background colours, bit 4 the font has 512 characters. A palette of 48 bytes (red, green, blue, 0 to 63) and the font (1 byte for each row of a character, the highest bit on the left) follow, if they are there. The picture has two bytes for each cell: the character and its colours.

In a packed picture, the top two bits of a byte give the kind of run and the other six the number of cells - 1 ([deark](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/bintext.c)):

- 0: plain pairs of character and colours follow.
- 1: one character, then the colours for each cell.
- 2: the colours, then a character for each cell.
- 3: one character and one byte of colours, repeated.

A run doesn't go on into the next row.

What the ArchiveTeam wiki says:

### Disambiguation

xbin is also the name of an old utility<http://cd.textfiles.com/sourcecode/unix_c/macintsh/> that translates [BinHex](https://fileformats.archiveteam.org/wiki/BinHex) files.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/XBIN>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/XBIN), CC0
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [dexvert: `src/format/image/xb.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/xb.js)
- [deark: `modules/bintext.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/bintext.c)
- <https://web.archive.org/web/20120204063040/http://www.acid.org/info/xbin/x_spec.htm>
