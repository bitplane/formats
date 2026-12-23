---
id: zx-spectrum-snapshot-sna-hobetta-screen
name: "ZX Spectrum snapshot SNA / Hobetta screen"
also_known_as: []
kinds: ["raster"]
extensions: ["sna", "$c", "$s", "!s"]
mime_types: []
platforms: ["ZX Spectrum"]
developers: []
first_released: "~1987"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["zxSpectrumSnapshot", "z80ScreenDumpZXHOB"]
opened_by: "library"
status: researched
needs: ["date"]
---

# ZX Spectrum snapshot SNA / Hobetta screen

Two formats that are not pictures themselves but can hold a [ZX Spectrum screen](../s/scr-zx-spectrum.md). An SNA file is a copy of the whole memory, made by an emulator. A Hobeta file is a file taken from a TR-DOS disk.

## How to recognise it

No signature. SNA files have 49179 bytes, or 131103 or 147487 for a Spectrum 128.

Names other tools give it: `ZX Spectrum Snapshot :zxsna:`, `Z80 Screen dump :zxhob:`.

## Versions and variants

| Kind | Extension |
|---|---|
| SNA, 48K and 128K | `.sna` |
| Hobeta | `.$c`, `.$s`, `.!s` |

## What opens it

| Program | What it does |
|---|---|
| [pillow-zx-spectrum](https://pypi.org/project/pillow-zx-spectrum/) (Pillow plugin) | reads |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [World of Spectrum: file formats](https://worldofspectrum.org/faq/reference/formats.htm), with the layout of SNA

## Samples

- [dexvert samples: zxSpectrumSnapshot](https://sembiance.com/fileFormatSamples/image/zxSpectrumSnapshot/)
- [dexvert samples: z80ScreenDumpZXHOB](https://sembiance.com/fileFormatSamples/image/z80ScreenDumpZXHOB/)

## Original software

None; many emulators write SNA files.

## Related formats

- [ZX Spectrum screen](../s/scr-zx-spectrum.md)

## Technical specification

An SNA file has 27 bytes for the state of the processor, one of them the border colour (at 26). The memory follows, from address 16384 on. The screen is the first thing in it, so it is at 27 in the file. The layout of Hobeta files was not found.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 499
- <https://worldofspectrum.org/faq/reference/formats.htm>
