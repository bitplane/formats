---
id: knitout
name: "Knitout (K)"
also_known_as: []
kinds: ["vector"]
extensions: ["k"]
mime_types: []
platforms: []
developers: ["Carnegie Mellon University Textiles Lab"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Knitout (K)

An open text language for knitting machines, by the Textiles Lab of Carnegie Mellon University. Each line is one step of the machine: make a loop on this needle with that yarn, or move a loop to the other bed. It doesn't depend on the make of machine. Other tools turn it into the files that real machines take.

## How to recognise it

The first line is `;!knitout-` and a version number. The version in use is 2, so `;!knitout-2`.

## Versions and variants

The number in the file goes up only when the language itself grows. The description has versions of its own:

| Description | What changed |
|---|---|
| 0.4 | written anew and given to the public domain |
| 0.5 | the sign of `rack` turned round |
| 0.5.1 | `;!source:` comments |
| 0.5.2 | made it clear that `;;Carriers:` must be there |
| 0.6 | the form of the `;;Carriers:` line |

A file for description 0.4 has its racking the other way.

## What opens it

| Program | What it does |
|---|---|
| [Knitout Live Visualizer](https://github.com/textiles-lab/knitout-live-visualizer) (MIT) | draws it, [in the browser](https://textiles-lab.github.io/knitout-live-visualizer/) |
| [knitout-backend-kniterate](https://github.com/textiles-lab/knitout-backend-kniterate) (MIT) | makes a [Kniterate KC](../k/kniterate-kc.md) |
| [knitout_to_dat_python](https://github.com/mhofmann-Khoury/knitout_to_dat_python) (MIT) | goes both ways between it and [Shima Seiki DAT](../s/shima-seiki-dat.md) |
| [smobj](https://github.com/textiles-lab/smobj) | `knitout-to-smobj` makes a [mesh of the stitches](../s/smobj-stitch-mesh.md) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The Knitout file format](https://textiles-lab.github.io/knitout/knitout.html), the full description, in the public domain
- [Extensions](https://textiles-lab.github.io/knitout/extensions.html)

## Samples

- [knitout-examples](https://github.com/textiles-lab/knitout-examples/tree/8d2cd3e9e7248a148bc2da0d53aa2f08e8903ae8), in the public domain
- The description has a complete small file.
- [knitout-backend-kniterate, `test-files`](https://github.com/textiles-lab/knitout-backend-kniterate/tree/b19ae3d25fe7b977513362731ed1ff9220dacf69/test-files)

## Original software

None. Programs write it, or people by hand.

## Related formats

- [Kniterate KC](../k/kniterate-kc.md) and [Shima Seiki DAT](../s/shima-seiki-dat.md): files for real machines that are made from it
- [SMOBJ](../s/smobj-stitch-mesh.md) and [YARNS](../y/yarns-yarn-curves.md): the same lab's files for the shape of the knitting

## Technical specification

UTF-8 text. Lines end with a line feed, and only spaces and tabs separate words.

### Head

After the first line come lines that start with two semicolons, a name, a colon and a space.

| Line | Meaning |
|---|---|
| `;;Carriers:` | the yarn carriers, front to back. Must be there |
| `;;Machine:` | model |
| `;;Gauge:` | needles in an inch |
| `;;Yarn-C:` | the yarn in carrier C, and its colour |
| `;;Position:` | `Left`, `Center`, `Right` or `Keep` |
| `;;X-...:` | extensions |

If more than one carrier shares a rail, their names have commas between them, and a semicolon parts the left side from the right.

### Steps

Then each line is a step, a comment that starts with a semicolon, or a step with a comment after it.

| Step | Meaning |
|---|---|
| `knit D N CS` | pull a new loop through the loops on needle N, which come off |
| `tuck D N CS` | add a loop to those on needle N |
| `split D N N2 CS` | as `knit`, but the old loops go to needle N2 on the other bed |
| `miss D N CS` | move the carriers past needle N without a loop |
| `drop N` | same as `knit + N` without yarn |
| `amiss N` | same as `tuck + N` without yarn |
| `xfer N N2` | same as `split + N N2` without yarn: moves the loops |
| `in CS`, `inhook CS` | bring yarn in, straight or with the hook |
| `releasehook CS` | let go of the yarn on the hook |
| `out CS`, `outhook CS` | take yarn out |
| `stitch L T` | size of the stitch: how far the needle pulls before and after the loop |
| `rack R` | shift the back bed against the front bed |
| `pause` | wait for the operator |
| `x-...` | extensions. A reader warns of ones it doesn't know, and goes on |

| Letter | Meaning |
|---|---|
| D | `+` towards higher needle numbers, `-` towards lower |
| N, N2 | a needle: `f` or `b` for the front or back bed and a number, which can be below 0. `fs` and `bs` are sliders |
| CS | names of carriers, or nothing |
| R | back needle B lines up with front needle B + R. Parts of a whole are allowed |

A comment that starts with `!source:` names the line of the program that wrote this step.

### To draw it

The file has no picture and no rows. A viewer must follow the loops: keep for each needle the loops on it, and for each new loop the ones it was pulled through. A simple chart takes the needle as the column and starts a new row when the direction changes.

A tool may join steps into one pass of the carriage, as long as the result is the same as doing them one at a time.

## Open questions and notes

- The way to a simple chart is our own suggestion. The description doesn't tell how to draw a file.
- The language leaves out how the cloth is pulled down, which differs between machines.

## Sources

- Date: not found. The description lists its versions without years. Its [repository](https://github.com/textiles-lab/knitout) starts in May 2017 with the rewriting that became 0.4.
- [The Knitout file format, version 0.6](https://textiles-lab.github.io/knitout/knitout.html)
- [knitout-backend-kniterate: `knitout-to-kcode.js`](https://github.com/textiles-lab/knitout-backend-kniterate/blob/b19ae3d25fe7b977513362731ed1ff9220dacf69/knitout-to-kcode.js)
- [knitout_to_dat_python: README](https://github.com/mhofmann-Khoury/knitout_to_dat_python/blob/897651153fd0380dc20d6578f8bc81a48f96a8c2/README.md)
- [smobj](https://github.com/textiles-lab/smobj)
