---
id: bin-binary-text
name: "BIN (Binary Text)"
also_known_as: ["BIN", "BinText", "Binary Text"]
kinds: ["text or character art"]
extensions: ["bin"]
mime_types: []
platforms: ["DOS"]
developers: []
first_released: "?1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "BIN (Binary Text)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["binaryText"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# BIN (Binary Text)

BIN (or Binary Text, BinaryText, BinText, Binary, BiNARY, etc.) is a character graphics format associated with the [ANSI Art](../a/ansi-art.md) community. Its lack of a distinctive name, file extension, or signature makes it difficult to find information about it.

## How to recognise it

There is no signature. Some files end with a SAUCE record, a note about the picture that starts with the letters `SAUCE`. The extension is `.bin`, which many other kinds of file use too.

## Versions and variants

There are no versions.

## What opens it

| Program | What it does |
|---|---|
| ffmpeg | decodes the picture |
| ansilove | decodes the picture |
| abydosconvert | decodes the picture |
| deark | decodes the picture: width comes from the SAUCE record or the user |
| textmode2png | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [Ansilove](https://www.ansilove.org/)
See also [ANSI Art](../a/ansi-art.md).

## Documentation

- [ArchiveTeam wiki: BIN (Binary Text)](https://fileformats.archiveteam.org/wiki/BIN_(Binary_Text))

## Samples

- [2013 - 16 - TCF - 16 - Colors.bin](http://sixteencolors.net/pack/tcf20/2013%20-%2016%20-%20TCF%20-%2016%20-%20Colors.bin)
- [dexvert samples: binaryText](https://sembiance.com/fileFormatSamples/image/binaryText/)

## Original software

- [TheDraw, version of September 1991](https://archive.org/details/msdos_festival_TDRAW500) (Ian E. Davis, DOS, shareware)

TheDraw can save its pictures as `.BIN`, says [Wikipedia](https://en.wikipedia.org/wiki/TheDraw). Which program did so first isn't known.

## Related formats

- [ANSI Art](../a/ansi-art.md): the same pictures as text with commands
- [XBIN](../x/xbin.md): a later format that adds a header, a palette and a font

## Technical specification

What the ArchiveTeam wiki says:

### Format details

BIN is basically a raw copy of PC screen memory, with each character encoded as two bytes in the usual PC way: one for the character code, followed by one for the attributes. The character encoding would be one of the [MS-DOS encodings](https://fileformats.archiveteam.org/wiki/MS-DOS_encodings), usually [CP437](https://fileformats.archiveteam.org/wiki/CP437) in English-speaking countries. There are usually 160 characters (320 bytes) per line. Some BIN files have a [SAUCE](https://fileformats.archiveteam.org/wiki/SAUCE) metadata segment at the end of the file, which may specify a different number of characters per line.

## Open questions and notes

- deark takes the width from the SAUCE record or from the user. Without one of them, 160 is the usual guess.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BIN_(Binary_Text)), CC0
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [dexvert: `src/format/image/binaryText.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/binaryText.js)
- [deark: `modules/bintext.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/bintext.c)
