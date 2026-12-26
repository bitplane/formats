---
id: teletext
name: "Teletext (raw page / T42 packets)"
also_known_as: []
kinds: ["text or character art"]
extensions: ["bin", "t42", "tti", "ep1", "ttx", "car", "epx"]
mime_types: []
platforms: []
developers: []
first_released: "1976"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["teletext", "teletextPackets", "mrgSystemsText", "softelText"]
opened_by: "open tool"
status: researched
needs: []
---

# Teletext (raw page / T42 packets)

Pages of teletext, the text service sent with a television signal. A page is a grid of 40x24 characters in eight colours, and some characters are small blocks for drawing. Several file formats hold such pages.

## How to recognise it

| File | Start |
|---|---|
| `.ep1` | `FE 01 09 00 00 00` |
| `.ttx` (Cebra) | `CEBRA Teletext V` |
| `.tti` | lines of text such as `PN,10000` |
| `.bin`, `.t42` | no signature |

A `.car` file is a carousel: several raw pages of 960 bytes, one after another. The endings `.ep1` and `.epx` are read by the same viewer, which knows both from their first bytes.

## Versions and variants

| File | Made by | What it holds |
|---|---|---|
| raw page | – | 40 characters for each line, one after the other |
| `.t42` | – | the data as sent, in packets |
| `.tti` | MRG Systems | text that can be read by people |
| `.ep1` | Softel, for its editor Flair | one page |
| `.ttx` | Cebra | not looked into |
| hash string | Simon Rawles, for the web editor edit.tf | one page as text at the end of a web address, after `#` |

The teletext standard itself has levels 1 (1976), 1.5 (1981), 2 (1988) and later ones, with more characters and colours.

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | reads raw pages, `.t42`, `.tti`, `.ep1` and `.ttx` |
| dexvert | identifies only |
| textmodes parser (Go) | reads `.ep1`, `.tti` and raw pages |
| TtxFromTS | writes `.tti` and `.t42` from recorded television |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [EN 300 706](https://www.etsi.org/deliver/etsi_en/300700_300799/300706/01.02.01_60/en_300706v010201p.pdf): the teletext standard
- [textmodes parser: `ep1.go`](https://github.com/textmodes/parser/blob/adf782a8335b1d0bf449771a42bf94eb1ed89960/text/teletext/ep1.go) and [`tti.go`](https://github.com/textmodes/parser/blob/adf782a8335b1d0bf449771a42bf94eb1ed89960/text/teletext/tti.go)
- [Teletext control characters](http://mdfs.net/Info/Comp/Teletext/Controls), J.G. Harston: codes for colours and effects, and the layout of the blocks
- [Teletext page hashstring format](https://github.com/rawles/edit.tf/wiki/Teletext-page-hashstring-format), edit.tf wiki: a page inside a web address
- [Teletext Recovery Editor documentation](https://teletextarchaeologist.org/software/tre-documentation/): explains the kinds of file

## Samples

- [dexvert samples: teletext](https://sembiance.com/fileFormatSamples/image/teletext/)
- [dexvert samples: teletextPackets](https://sembiance.com/fileFormatSamples/image/teletextPackets/)
- [dexvert samples: mrgSystemsText](https://sembiance.com/fileFormatSamples/image/mrgSystemsText/)
- [dexvert samples: softelText](https://sembiance.com/fileFormatSamples/image/softelText/)

## Original software

- [vtx.datatype 1.6](https://aminet.net/package/util/dtype/vtx_dt) (2020) at Aminet: lets Amiga programs show `.bin`, `.car`, `.ep1` and `.epx` files
- [ppmtovtx 1.3](https://aminet.net/package/gfx/pbm/ppmtovtx) at Aminet: turns a picture into a page

## Related formats

None known.

- [Prestel and CEPT-3 videotex frame](../p/prestel-frame.md): pages with the same characters that came over the telephone line

## Technical specification

An `.ep1` file has six fixed bytes, 1000 bytes for the page and two zero bytes. In a `.tti` file each line starts with two letters and a comma. `PN` gives the page number, `SC` the number of the part, `PS` the status, `CT` the time to show it and `OL` a line of the page.

### Characters and colours

A page is a screen of 40 × 25 characters. Each character has 6 × 10 pixels, which are 4/3 as wide as high. A code has 7 bits; the control codes are often written with bit 7 set.

| Code (hex) | Meaning | At the start of a line |
|---|---|---|
| 81 to 87 | text in red, green, yellow, blue, magenta, cyan, white | white |
| 91 to 97 | graphics in the same colours | |
| 88, 89 | flash on, off | off |
| 8A, 8B | end, start of a box | |
| 8C, 8D | normal, double height | normal |
| 98 | hidden text | |
| 99, 9A | blocks joined, with gaps | joined |
| 9C, 9D | black background, the present colour becomes the background | black |
| 9E, 9F | hold graphics, release | release |

A control code takes the place of one character and looks like a space. After "hold graphics" it shows the last block character again.

A graphics character with bit 5 set is a block of 2 × 3 parts: bits 0 and 1 are the upper two, 2 and 3 the middle two, 4 and 6 the lower two, left before right. With bit 5 clear it stays a letter.

On computers with the SA5050 chip, such as the BBC Micro, `#`, `_` and `£` are stored as 5F, 60 and 23 in the screen's memory.

### The hash string

After `#` comes one hexadecimal digit. Its low 3 bits are the character set of the SAA505x chips, and its highest bit says that the codes for black text are used. Then come a colon and 1,167 digits of base64, in the form for web addresses (RFC 4648). They hold 25 lines of 40 characters with 7 bits each, highest bit first; 2 bits are left over. Before September 2015 there were 24 lines and 1,120 digits.

Since 2017 more parts can follow, each with a colon, a name and a value: `PN` page number, `PS` status, `SC` number of the part, `RE` region of the character set, `X25`, `X26`, `X270`, `X280` and `X284` for the packets with the same numbers in the standard.

## Open questions and notes

- The textmodes parser takes only 24 lines from an `.ep1` file and then expects the two zero bytes, although the size it names in the same file has 25 lines.

## Sources

- Date: <https://en.wikipedia.org/wiki/World_System_Teletext>
- [abydos' format list](http://snisurset.net/code/abydos/) lines 37, 158, 230
- [dexvert: `src/format/image/teletext.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/teletext.js)
- <https://github.com/textmodes/parser/blob/adf782a8335b1d0bf449771a42bf94eb1ed89960/text/teletext/ep1.go>
- <https://github.com/textmodes/parser/blob/adf782a8335b1d0bf449771a42bf94eb1ed89960/text/teletext/tti.go>
- <https://teletextarchaeologist.org/software/tre-documentation/>
- <https://github.com/orryverducci/TtxFromTS>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html)
- [EN 300 706](https://www.etsi.org/deliver/etsi_en/300700_300799/300706/01.02.01_60/en_300706v010201p.pdf)
- [Teletext control characters](http://mdfs.net/Info/Comp/Teletext/Controls)
- [Teletext page hashstring format](https://github.com/rawles/edit.tf/wiki/Teletext-page-hashstring-format)
- [vtx.datatype 1.6](https://aminet.net/package/util/dtype/vtx_dt)
