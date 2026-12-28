---
id: templeos-gr
name: "TempleOS GR picture"
also_known_as: ["LoseThos graphic"]
kinds: ["raster"]
extensions: ["gr", "gr.z"]
mime_types: []
platforms: ["TempleOS"]
developers: ["Terry A. Davis"]
first_released: "<=2013"
date_basis: "sourced limit: the first year of the name TempleOS"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date"]
---

# TempleOS GR picture

The picture format of TempleOS, an operating system that Terry A. Davis wrote alone. It has 16 colours, plus see-through pixels. The system had earlier names, among them LoseThos.

## How to recognise it

No mark was found in the source. The end of the name is `.GR.Z` by default.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [TempleOS](https://github.com/cia-foundation/TempleOS) | the operating system itself, with full source; `GRRead` loads a picture and `GRWrite` saves it |

## Documentation

- [TempleOS, `GRFiles.DD`](https://github.com/cia-foundation/TempleOS/blob/c26482bb6ad3f80106d28504ec5db3c6a360732c/Doc/GRFiles.DD): description by the author
- [TempleOS, `GrDC.HC`](https://github.com/cia-foundation/TempleOS/blob/c26482bb6ad3f80106d28504ec5db3c6a360732c/Adam/Gr/GrDC.HC): the functions that load and save
- [TempleOS, `KernelA.HH`](https://github.com/cia-foundation/TempleOS/blob/c26482bb6ad3f80106d28504ec5db3c6a360732c/Kernel/KernelA.HH): the class `CDC`, whose first part is saved

## Samples

- [`StadiumBG.GR`](https://github.com/cia-foundation/TempleOS/blob/c26482bb6ad3f80106d28504ec5db3c6a360732c/Demo/Games/Stadium/StadiumBG.GR): background of a game in the source of TempleOS

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Each pixel is one byte. The values 0 to 15 are the 16 colours, and FF (hexadecimal) is see-through.

The saving function writes the first part of the class `CDC`:

| Bytes | Meaning |
|---|---|
| 8 | date and time |
| 4 + 4 | `x0` and `y0` |
| 4 | width |
| 4 | stored width, rounded up to a multiple of 8 |
| 4 | height |
| 4 | flags: 1 packed, 2 with a palette |

If flag 2 is set, 16 colours follow, with 16 bits each for red, green, blue and filling. The pixels come last. The author says that they are packed with the usual LZW method of TempleOS.

## Open questions and notes

- The description in `GRFiles.DD` starts with the width and leaves out the date, `x0` and `y0`, which the source does save. No file was opened to see which is right.
- The same description says that a palette is never saved, but the source saves one if it is not the standard one.
- Not checked: a list of file endings gives `.lg?` for a graphic of LoseThos, the older name of the system.

## Sources

- Date: <https://en.wikipedia.org/wiki/TempleOS>
- [TempleOS, `GRFiles.DD`](https://github.com/cia-foundation/TempleOS/blob/c26482bb6ad3f80106d28504ec5db3c6a360732c/Doc/GRFiles.DD)
- [TempleOS, `GrDC.HC`](https://github.com/cia-foundation/TempleOS/blob/c26482bb6ad3f80106d28504ec5db3c6a360732c/Adam/Gr/GrDC.HC)
- [TempleOS, `KernelA.HH`](https://github.com/cia-foundation/TempleOS/blob/c26482bb6ad3f80106d28504ec5db3c6a360732c/Kernel/KernelA.HH)
