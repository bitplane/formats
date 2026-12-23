---
id: teletext
name: "Teletext (raw page / T42 packets)"
also_known_as: []
kinds: ["text or character art"]
extensions: ["bin", "t42", "tti", "ep1", "ttx"]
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

## Versions and variants

| File | Made by | What it holds |
|---|---|---|
| raw page | – | 40 characters for each line, one after the other |
| `.t42` | – | the data as sent, in packets |
| `.tti` | MRG Systems | text that can be read by people |
| `.ep1` | Softel, for its editor Flair | one page |
| `.ttx` | Cebra | not looked into |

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
- [textmodes parser: `ep1.go`](https://github.com/textmodes/parser/blob/master/text/teletext/ep1.go) and [`tti.go`](https://github.com/textmodes/parser/blob/master/text/teletext/tti.go)
- [Teletext Recovery Editor documentation](https://teletextarchaeologist.org/software/tre-documentation/): explains the kinds of file

## Samples

- [dexvert samples: teletext](https://sembiance.com/fileFormatSamples/image/teletext/)
- [dexvert samples: teletextPackets](https://sembiance.com/fileFormatSamples/image/teletextPackets/)
- [dexvert samples: mrgSystemsText](https://sembiance.com/fileFormatSamples/image/mrgSystemsText/)
- [dexvert samples: softelText](https://sembiance.com/fileFormatSamples/image/softelText/)

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

An `.ep1` file has six fixed bytes, 1000 bytes for the page and two zero bytes. In a `.tti` file each line starts with two letters and a comma. `PN` gives the page number, `SC` the number of the part, `PS` the status, `CT` the time to show it and `OL` a line of the page.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/World_System_Teletext>
- [abydos' format list](http://snisurset.net/code/abydos/) lines 37, 158, 230
- [dexvert: `src/format/image/teletext.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/teletext.js)
- <https://github.com/textmodes/parser/blob/master/text/teletext/ep1.go>
- <https://github.com/textmodes/parser/blob/master/text/teletext/tti.go>
- <https://teletextarchaeologist.org/software/tre-documentation/>
- <https://github.com/orryverducci/TtxFromTS>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html)
