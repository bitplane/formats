---
id: omicron-matrix
name: "Omicron MATRIX"
also_known_as: ["MTRX", "Omicron Matrix SPM"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["mtrx"]
mime_types: []
platforms: ["Windows"]
developers: ["Omicron NanoTechnology"]
first_released: "<=2008"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "documentation", "original software"]
---

# Omicron MATRIX

Pictures and curves from Omicron's scanning probe microscopes, written by the control program MATRIX. One session has many files: one for each scanned channel with only the raw numbers, and one parameter file that tells the size, the scale and the meaning of all of them.

## How to recognise it

Both kinds of file begin with `ONTMATRX0101`. A file with a scan goes on with `TLKB`, a parameter file with `ATEM`.

## Versions and variants

| File | Name | Contents |
| --- | --- | --- |
| Scan or curve | `<name>--<session>_<number>.<channel>_mtrx` | one channel of one scan |
| Parameters | `<name>_0001.mtrx` | settings, changes of settings, and the names of the scan files |

MATRIX 1.0 and 2.1 build the names in slightly different ways.

## What opens it

| Program | What it does |
|---|---|
| Gwyddion | reads pictures; public source |
| pyMTRX (Python) | reads pictures and curves; public source |
| spm-rs (Rust) | reads pictures; public source |
| ststools (Python) | reads curves; public source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Gwyddion: `omicronmatrix.c`](https://github.com/christian-sahlmann/gwyddion/blob/b0a16600d36fca015c2c3aabda489ea38db0e969/modules/file/omicronmatrix.c), in a copy of its source on GitHub: both files, block by block.
- [pyMTRX: `experiment.py`](https://github.com/ampron/pyMTRX/blob/5514083a58a99308735ea014ce2f8e6b60c6de4e/pyMTRX/experiment.py): a reader with notes on the blocks and on mirrored axes.
- [spm-rs: `paraminfo.rs`](https://github.com/matkrin/spm-rs/blob/bef6a766a0913451bd6bca822418e352632daded/src/omicron_matrix/paraminfo.rs) and [`scanfile.rs`](https://github.com/matkrin/spm-rs/blob/bef6a766a0913451bd6bca822418e352632daded/src/omicron_matrix/scanfile.rs): a reader in Rust.
- [ststools: `matrixFileHandling.py`](https://github.com/rafinhareis/ststools/blob/ba779c6c1926c790086b3a853a1249336a7979d4/ststools/matrixFileHandling.py): a reader for curves.
- [MATRIX versus SCALA](https://scientaomicron.com/Downloads/Brochures/SPM/MATRIX_versus_SCALA_SO_Brochure.pdf): the maker's brochure of 2015 on version 3.2. It describes the program, not the files

## Samples

- [spm-rs, test files](https://github.com/matkrin/spm-rs/tree/bef6a766a0913451bd6bca822418e352632daded/tests/test_files): the picture `20201111--4_1.Z_mtrx` and its parameter file `20201111_0001.mtrx`
- [pyMTRX, test data](https://github.com/ampron/pyMTRX/tree/5514083a58a99308735ea014ce2f8e6b60c6de4e/tests/test_data): pictures such as `2014Mar01-093225--7_100.Z_mtrx`, curves such as `2014Sep30-111118--1_1.I(V)_mtrx`, and parameter files
- [ststools, examples](https://github.com/rafinhareis/ststools/tree/ba779c6c1926c790086b3a853a1249336a7979d4/Exemplos/Omicron/matrix): curves ending in `.I(V)_mtrx`, by their names of January 2024

## Original software

The program MATRIX came with the instruments. Not found: the titles on archive.org, the web archive's lists for omicron.de, omicron-instruments.com and omicron-nanotechnology.com and one web search gave no program. The maker, now Scienta Omicron, still offers [upgrades](https://www.scientaomicron.com/Services-Support/Service-Upgrades/SPM/MATRIX_SO_Flyer_2023.pdf) to owners, by its flyer of 2023.

## Related formats

- [Omicron SCALA](../o/omicron-scala.md), the format of the control program before MATRIX
- [Omicron flat](../o/omicron-flat.md), a later export format that keeps everything in one file
- [Omicron STMPRG](../o/omicron-stmprg.md), an older format of the same maker

## Technical specification

Low byte first. After the 12 bytes `ONTMATRX0101` the file is a chain of blocks. The names of the blocks are written backwards: `TLKB` is BLKT.

A block has a 4-letter name, a 32-bit length and, in most kinds, 8 bytes for the time, of which the first 4 are the seconds since 1970. The blocks `REFX`, `NACS`, `TCID`, `SCHC`, `TSNI`, `SXNC` and `LNEG` have no time. A text is a 32-bit number of characters, then UTF-16. A value has a 4-letter type: `GNOL` 32-bit whole number, `LOOB` 32-bit yes or no, `BUOD` 64-bit float, `GRTS` text.

**Scan file.** The block `TLKB` contains two more:

| Block | Contents |
| --- | --- |
| `CSED` | 20 bytes whose meaning isn't known, 32-bit number of planned points, 32-bit number of points that were taken |
| `ATAD` | the points, 32-bit whole numbers with a sign |

The width and height aren't in this file. Without the parameter file, Gwyddion takes the square root of a quarter of the points.

**Order of the points.** They come as they were measured. A full scan first goes up from the bottom row and then down from the top row. In each row the forward scan comes first, then the way back, from right to left. That makes four pictures. The setting `Grid_Mode` (also `Scan_Constraint`) can switch off the downward pass (1, two pictures) or also the way back (2, one picture).

**Parameter file**

| Block | Contents |
| --- | --- |
| `ATEM` | name and version of the program, profile, user |
| `DPXE`, `LNEG` | texts on the experiment |
| `TSNI` | the parts of the instrument |
| `APEE` | all settings at the start, as groups of name, unit and value |
| `DOMP` | one setting that was changed |
| `TCID` | names and units of the channels |
| `REFX` | scale of each channel |
| `KRAM` | calibration |
| `FERB` | name of a scan file; the settings that stand before it apply to that file |
| `DEOE` | end |

The size of the picture is in the group `XYScanner`: `Width` and `Height` in metres, `X_Points` (or `Points`) and `Y_Points` (or `Lines`).

**Scale.** `TFF_Linear1D`: value = (number − `Offset`) ÷ `Factor`. `TFF_MultiLinear1D`: value = (number − `PreOffset`) × (`Raw_1` − `PreOffset`) ÷ (`NeutralFactor` × `PreFactor`).

## Open questions and notes

- Gwyddion takes the 8 bytes for the time as one number. pyMTRX reads the seconds from the first 4 and gives no meaning to the others.

## Sources

- [Gwyddion: `omicronmatrix.c`](https://github.com/christian-sahlmann/gwyddion/blob/b0a16600d36fca015c2c3aabda489ea38db0e969/modules/file/omicronmatrix.c)
- [pyMTRX: `experiment.py`](https://github.com/ampron/pyMTRX/blob/5514083a58a99308735ea014ce2f8e6b60c6de4e/pyMTRX/experiment.py)
- [spm-rs: `paraminfo.rs`](https://github.com/matkrin/spm-rs/blob/bef6a766a0913451bd6bca822418e352632daded/src/omicron_matrix/paraminfo.rs)
- [`scanfile.rs`](https://github.com/matkrin/spm-rs/blob/bef6a766a0913451bd6bca822418e352632daded/src/omicron_matrix/scanfile.rs)
- [ststools: `matrixFileHandling.py`](https://github.com/rafinhareis/ststools/blob/ba779c6c1926c790086b3a853a1249336a7979d4/ststools/matrixFileHandling.py)
