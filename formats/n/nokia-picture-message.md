---
id: nokia-picture-message
name: "Nokia Picture Message"
also_known_as: ["NPM"]
kinds: ["raster"]
extensions: ["npm"]
mime_types: []
platforms: ["mobile phones"]
developers: []
first_released: "~1999"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Nokia Picture Message"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["nokiaPictureMessage"]
opened_by: "open tool"
status: researched
needs: ["date", "versions"]
---

# Nokia Picture Message

A small black and white picture with a line of text, sent from one Nokia phone to another as a message. It is normally 72×28 pixels.

## How to recognise it

Begins with the text `NPM` and a zero byte. The extension is `.npm`.

Names other tools give it: `Nokia Picture Message bitmap`, `deark: npm`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture and shows the text |
| wuimg | decodes the picture |
| Netpbm | `pbmtonokia -fmt NPM` writes it |
| [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor) | listed by the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from Nokia.

## Samples

- [KESSLER Wireless Design - Samples](http://www.kessler-design.com/wireless/samples.html)
- [dexvert samples: nokiaPictureMessage](https://sembiance.com/fileFormatSamples/image/nokiaPictureMessage/)

## Original software

None recorded yet.

## Related formats

- [Nokia Logo Manager bitmap](../n/nokia-logo-manager-bitmap.md): can hold the same picture without the text
- The masks of [NeoPaint](../n/neopaint-mask-stamp-pattern.md) have the same extension, `.npm`

## Technical specification

From deark's source:

- `NPM` and a zero byte
- the length of the text (1 byte), then the text
- a byte that deark skips
- the width and the height, 1 byte each
- three bytes that deark skips
- the pixels, one bit each. Every row begins on a new byte, and a 1 is black

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Nokia_Picture_Message), CC0
- [dexvert: `src/format/image/nokiaPictureMessage.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/nokiaPictureMessage.js)
- [deark: `modules/nokia.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/nokia.c)
- [Netpbm: `pbmtonokia.c`](https://sourceforge.net/p/netpbm/code/HEAD/tree/trunk/converter/pbm/pbmtonokia.c)
- [wuimg: `FORMATS.txt`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/FORMATS.txt)
