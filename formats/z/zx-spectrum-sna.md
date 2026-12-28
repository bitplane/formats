---
id: zx-spectrum-sna
name: "ZX Spectrum snapshot (SNA)"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["sna"]
mime_types: []
platforms: ["ZX Spectrum"]
developers: []
first_released: "<=2000"
date_basis: "sourced limit: XnView's format list of January 2000 names it; our estimate without a source: about 1987"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["zxSpectrumSnapshot"]
opened_by: "library"
status: researched
needs: ["date"]
---

# ZX Spectrum snapshot (SNA)

A copy of the whole memory of a ZX Spectrum, made by an emulator. It is not a picture itself, but the [screen](../s/scr-zx-spectrum.md) is the first thing in it, so picture viewers can show it.

## How to recognise it

No signature. SNA files have 49179 bytes, or 131103 or 147487 for a Spectrum 128.

Names other tools give it: `ZX Spectrum Snapshot :zxsna:`.

## Versions and variants

| Kind | Length |
|---|---|
| 48K | 49,179 bytes |
| 128K | 131,103 bytes, or 147,487 if the paged bank is 5 or 2 |

From [the Sinclair FAQ](https://rk.nvg.ntnu.no/sinclair/faq/fileform.html).

## What opens it

| Program | What it does |
|---|---|
| [pillow-zx-spectrum](https://pypi.org/project/pillow-zx-spectrum/) (Pillow plugin) | reads |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [World of Spectrum: file formats](https://worldofspectrum.org/faq/reference/formats.htm), with the layout of SNA
- [The Sinclair FAQ: emulator file formats](https://rk.nvg.ntnu.no/sinclair/faq/fileform.html), with both kinds

## Samples

- [dexvert samples: zxSpectrumSnapshot](https://sembiance.com/fileFormatSamples/image/zxSpectrumSnapshot/)

## Original software

None; many emulators write SNA files.

## Related formats

- [ZX Spectrum screen](../s/scr-zx-spectrum.md): the picture inside
- [Hobeta](../h/hobeta.md): a disk file that can hold a screen

## Technical specification

An SNA file has 27 bytes for the state of the processor, one of them the border colour (at 26). The memory follows, from address 16384 on. The screen is the first thing in it, so it is at 27 in the file.

The 128K kind adds 4 bytes after the first 49,179, and then the memory banks that are not in the first part.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20000118231501/http://perso.wanadoo.fr:80/pierre.g/html/formatsgb.html), archived 18 January 2000
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 499
- <https://worldofspectrum.org/faq/reference/formats.htm>
- [The Sinclair FAQ: emulator file formats](https://rk.nvg.ntnu.no/sinclair/faq/fileform.html)
