---
id: kniterate-kc
name: "Kniterate machine file (KC)"
also_known_as: ["k-code", "KC"]
kinds: ["vector"]
extensions: ["kc"]
mime_types: []
platforms: []
developers: ["Kniterate"]
first_released: ""
date_basis: "no source; the open tool dates from September 2020"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification", "original software"]
---

# Kniterate machine file (KC)

The program that a Kniterate knitting machine runs. It is plain text. For each pass of the carriage it says which needles work on each of the two beds, how big the stitches are, and which yarn is used. The maker's web editor writes it, and so does an open tool that starts from Knitout, a text language for knitting machines.

## How to recognise it

As the open tool writes it, the file starts with the lines `HOME` and `RACK:0`. The machine wants the file to be named `command.kc`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Kniterate's editor | writes. [A user says](https://soup.agnescameron.info/2026/03/25/kniterate-waste-section.html) it can't take a `.kc` back in |
| [knitout-backend-kniterate](https://github.com/textiles-lab/knitout-backend-kniterate) (Carnegie Mellon Textiles Lab; MIT) | writes, from Knitout |

No tool that turns a `.kc` back into Knitout or a picture was found.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

One search found no description from the maker. The layout here comes from the source of the open tool:

- [`knitout-to-kcode.js`](https://github.com/textiles-lab/knitout-backend-kniterate/blob/b19ae3d25fe7b977513362731ed1ff9220dacf69/knitout-to-kcode.js)
- [Agnes Cameron: Kniterate waste section](https://soup.agnescameron.info/2026/03/25/kniterate-waste-section.html), about files of both kinds

## Samples

- [`test-files`](https://github.com/textiles-lab/knitout-backend-kniterate/tree/b19ae3d25fe7b977513362731ed1ff9220dacf69/test-files) of the open tool: two `.kc` files with the Knitout they were made from
- [`waste-test.kc`](https://github.com/agnescameron/blog/blob/f158d35cef87d48d22d4f0660aa15a7e118c49ac/img/kniterate-code/waste-test.kc)

None of them has been opened here.

## Original software

Not found as a file: the editor runs on the maker's website. archive.org has nothing under the name Kniterate. The maker's own site didn't answer, and the web archive's list of it has no program.

## Related formats

- [Knitout](../k/knitout.md): the open language it can be made from

## Technical specification

This is what the open tool writes. The maker's editor may do some things differently.

One item to a line. Lines that start with `//` are comments. The file starts with `HOME`, `RACK:0`, and a comment with the file's first name. Then, for each pass:

| Line | Meaning |
|---|---|
| any text | optional: a message, where the machine is to pause |
| `//` four times | nothing known |
| `// ` and text | optional: a comment |
| `RACK:n` | how far the back bed is moved sideways; only when it changes |
| `FRNT:` | the needles of the front bed |
| `STIF:` | the stitch sizes of the front bed |
| `REAR:` | the needles of the back bed |
| `STIR:` | the stitch sizes of the back bed |
| `>> Kn-Kn 5 100 300` | what the pass does |

**Needles.** 15 dots, a mark for each needle, and 15 dots. `-` is a needle that works, `_` one that doesn't. More characters are put in between: `/` and `\` where the carriage stops at the left and the right, and the number of the yarn carrier where that stops at the left and the right.

**Stitch sizes.** One character for each place in the row of needles, the 15 at each side too, but without the extra marks. `0` to `9` and `A` to `F` are rows in the machine's own table of stitches. The tool uses 5 for knitting and 3 for transfers when nothing else is asked for.

**The last line** has five parts:

| Part | Meaning |
|---|---|
| direction | `>>` to the right, `<<` to the left |
| kind | see below; the front bed first, then the back bed |
| carrier | the yarn carrier, 1 to 6, or 0 for none |
| speed | of the carriage; 100 unless something else is asked for |
| roller | how far the fabric is pulled down; 100 for a knitting pass unless something else is asked for |

| Kind | Meaning |
|---|---|
| `Kn-Kn` | knit, on either bed or both |
| `Tu-Tu` | tuck, on either bed or both |
| `Kn-Tu`, `Tu-Kn` | knit on one, tuck on the other |
| `Rr-Tr`, `Rl-Tr` | move or split loops to the front bed, carriage going right, left |
| `Tr-Rr`, `Tr-Rl` | move or split loops to the back bed, carriage going right, left |

## Open questions and notes

- The machine has 252 needles on each bed, but the tool writes 253 marks for a pass that knits or moves loops, and 252 for one where the carriage only moves.

## Sources

- Date: no source
- [knitout-backend-kniterate: `knitout-to-kcode.js`](https://github.com/textiles-lab/knitout-backend-kniterate/blob/b19ae3d25fe7b977513362731ed1ff9220dacf69/knitout-to-kcode.js)
- [knitout-backend-kniterate: README](https://github.com/textiles-lab/knitout-backend-kniterate/blob/b19ae3d25fe7b977513362731ed1ff9220dacf69/README.md)
- [Agnes Cameron: Kniterate waste section](https://soup.agnescameron.info/2026/03/25/kniterate-waste-section.html)
