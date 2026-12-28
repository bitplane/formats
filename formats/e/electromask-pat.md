---
id: electromask-pat
name: "Electromask / Mann pattern generator (PAT)"
also_known_as: ["Mann PG", "GCA/Mann 3000", "GCA/Mann 3600"]
kinds: ["vector"]
extensions: ["pat"]
mime_types: []
platforms: []
developers: ["D. W. Mann", "GCA", "Electromask"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "documentation", "original software"]
---

# Electromask / Mann pattern generator (PAT)

Jobs for optical pattern generators, machines that made the masks for computer chips by flashing one rectangle after another onto a glass plate. The file is a list of these flashes as letters with numbers.

## How to recognise it

There is no signature. The files are text, mostly in IBM's EBCDIC, sometimes in ASCII: words such as `X43000`, a semicolon after each flash and a dollar sign at the end. Old tapes also have endings of three characters that begin with 8 or end in m.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| Mann 1600A, 2600 | angles in whole degrees | LayoutEditor |
| Mann 3000 | angles in tenths of a degree | LayoutEditor |
| Mann 3600, 4600 | places may be negative; repeats; the first record may name the format (`T3600`, `T360M` metric, `T360E` inches) | LayoutEditor |
| Electromask 2000 | the same language | LayoutEditor |

## What opens it

| Program | What it does |
|---|---|
| LayoutEditor | reads and writes rectangles; it doesn't expand the repeats of the Mann 3600 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [LayoutEditor: Electromask](https://layouteditor.org/layout/file-formats/electromask): the words, the encoding, and the limits of each machine.

## Samples

None recorded yet.

## Original software

Not found. The files were made for pattern generators, machines that draw masks. The items of the Internet Archive were searched by title and maker.

## Related formats

- [OASIS (chip layout)](../o/oasis-chip-layout.md), a later format for whole chip layouts.
- [GDSII stream](../g/gdsii-stream.md), the usual format for whole chip layouts.

## Technical specification

**Words.** A letter with a whole number right after it. Spaces and line ends aren't needed.

| Letter | Meaning |
| --- | --- |
| `X`, `Y` | Centre of the rectangle |
| `W` | Width, along x when the angle is 0 |
| `H` | Height |
| `A` | Angle |
| `R`, `I` | Mann 3600: number of flashes in x and the distance between them |

A semicolon ends the flash. A word that is left out keeps its last value. A double quote begins a comment that goes to the end of the line. A dollar sign ends the file. Zeros in front may be left out.

**Units.** The file doesn't name them; they depend on the machine.

| Machine | X, Y | W, H | Angle |
| --- | --- | --- | --- |
| 1600A, 2600, metric | 0–100 mm in steps of 0.005 | 0.005–3 mm in steps of 0.005 | 0–89° in steps of 1° |
| 1600A, 2600, inches | 0–4 in steps of 0.00025 | 0.00025–0.12 in steps of 0.00025 | 0–89° in steps of 1° |
| 3000, metric | 0–100 mm in steps of 0.001 | 0.004–3 mm in steps of 0.001 | 0–89.9° in steps of 0.1° |
| 3000, inches | 0–4 in steps of 0.00005 | 0.004–0.12 in steps of 0.00005 | 0–89.9° in steps of 0.1° |
| 3600, 4600, metric | −75 to 75 mm in steps of 0.00025 | 0.002–1.5 mm in steps of 0.0005 | 0–89.9° in steps of 0.1° |

On the 3600 a decimal point is taken as standing in front of metric X, Y, W and H and behind A, unless the word has one of its own: `H2` and `H200` are both 0.2 mm, `A45` is 45°. LayoutEditor takes all lengths as micrometres and the angle as tenths of a degree.

**Axes.** On the Mann machines the origin is at the lower right, x grows to the left and angles turn clockwise. LayoutEditor doesn't mirror the picture.

**Encoding.** EBCDIC code pages 37 or 500. LayoutEditor writes a line end as the byte A0.

## Open questions and notes

- One search of public code found no other reader.

## Sources

- Date: no source
- [LayoutEditor: Electromask](https://layouteditor.org/layout/file-formats/electromask)
