---
id: hobeta
name: "Hobeta"
also_known_as: ["Hobetta", "ZX Spectrum Hobeta screen"]
kinds: ["document, catalogue or container"]
extensions: ["$c", "$s", "!s", "$b"]
mime_types: []
platforms: ["ZX Spectrum"]
developers: []
first_released: "<=2000"
date_basis: "sourced limit; the FAQ that names it was last changed on 2 May 2000"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["z80ScreenDumpZXHOB"]
opened_by: "library"
status: researched
needs: ["date", "original software"]
---

# Hobeta

A file taken from a TR-DOS disk of the ZX Spectrum, with its directory entry in front. It can hold any kind of file; picture viewers open it when it holds a [ZX Spectrum screen](../s/scr-zx-spectrum.md).

## How to recognise it

No signature. The extension is `$` or `!` and the letter of the TR-DOS file type, for example `.$c`. The first 15 bytes can be checked against the checksum after them.

Names other tools give it: `Z80 Screen dump :zxhob:`.

## Versions and variants

No versions are known. `B`, `C`, `D` and `#` are the usual file types.

## What opens it

| Program | What it does |
|---|---|
| [pillow-zx-spectrum](https://pypi.org/project/pillow-zx-spectrum/) (Pillow plugin) | reads a screen |
| [zxtools](https://github.com/codeatcpp/zxtools) (Python) | shows the header and takes it off |
| XnView | named in its format list, for `.$c`, `.$s` and `.!s` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [zxtools: `hobeta.py`](https://github.com/codeatcpp/zxtools/blob/master/zxtools/hobeta.py): the layout of the header
- [Hobeta, at speccy.info](http://speccy.info/Hobeta) (not opened)

## Samples

- [dexvert samples: z80ScreenDumpZXHOB](https://sembiance.com/fileFormatSamples/image/z80ScreenDumpZXHOB/)

## Original software

None found yet.

## Related formats

- [ZX Spectrum screen](../s/scr-zx-spectrum.md): the picture often inside
- [ZX Spectrum snapshot (SNA)](../z/zx-spectrum-sna.md): another file that can hold a screen

## Technical specification

From zxtools. Low byte first.

| Offset | Bytes | What it is |
|---|---|---|
| 0 | 8 | file name |
| 8 | 1 | file type, a letter |
| 9 | 2 | start address, or the length of the program for BASIC |
| 11 | 2 | length in bytes |
| 13 | 1 | first sector, or only a filler; the source is not sure |
| 14 | 1 | length in sectors |
| 15 | 2 | checksum of the 15 bytes before |

The file follows. The checksum adds, for every byte, 257 times its value and its position.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [zxtools: `hobeta.py`](https://github.com/codeatcpp/zxtools/blob/master/zxtools/hobeta.py)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 499
- [The Sinclair FAQ: emulator file formats](https://rk.nvg.ntnu.no/sinclair/faq/fileform.html), which lists it as an "image of a TR-DOS file"
