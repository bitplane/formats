---
id: pic2
name: "PIC2"
also_known_as: []
kinds: ["raster"]
extensions: ["p2"]
mime_types: []
platforms: []
developers: ["Yanagisawa"]
first_released: "~1992"
date_basis: "estimate, with a sourced limit of <=1996"
registry_ids:
  just_solve: "PIC2"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["yanagisawaPIC2"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# PIC2

PIC2 is a raster graphics format developed by A. Yanagisawa. It was used mainly in Japan.

See also [Pi](../p/pi-image-format.md), and [PIC](../p/pic-yanagisawa.md).

## How to recognise it

Files begin with ASCII "`P2DT`".

Names other tools give it: `PIC2 bitmap`.

## Versions and variants

| Block type | Compression | Source |
|---|---|---|
| `P2SS` | arithmetic coding | [XV: PIC2](https://www.ikemo.to/xv-jp-extension/e/pic2.html) |
| `P2SF` | run-length | same |
| `P2BM`, `P2BI` | none | same |

## What opens it

| Program | What it does |
|---|---|
| wuimg | partial: only the arithmetic-coded kind with 15 and 24-bit colour was tested; other kinds lack samples |
| XnView | needs a closed or Windows-only part |
| XV | reads and writes all four block types, 3 to 24-bit colour, and files with several pictures; the code comes from the Japanese extension |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [The XV Japanese extension](http://www.ikemo.to/xv-jp-extension/e/) → [xvpic2.c](https://github.com/jasper-software/xv/blob/main/src/xvpic2.c)
- [PIC2 Save/Load](https://discmaster.textfiles.com/browse/10329/MACPOWER-1996-09.ISO.7z/MACPOWER-1996-09.ISO/%E7%AC%AC%EF%BC%92%E7%89%B9%E9%9B%86%EF%BC%9A%E3%83%97%E3%83%A9%E3%82%B0%E3%82%A4%E3%83%B3%E5%A4%A7%E9%9B%86%E5%90%88/PIC2%20Save)

## Documentation

### More links

- [The XV Japanese extension: PIC2](http://www.ikemo.to/xv-jp-extension/e/pic2.html)

## Samples

- [dexvert samples: yanagisawaPIC2](https://sembiance.com/fileFormatSamples/image/yanagisawaPIC2/)

## Original software

None recorded yet.

## Related formats

- [Pi](../p/pi-image-format.md) and [PIC](../p/pic-yanagisawa.md): earlier formats by the same author
- [Pegasus PIC2](../p/pegasus-pic2.md): unrelated

## Technical specification

The header can hold the author, file name, title, program, product number, date and a comment. One or more picture blocks follow. In `P2SS` a pixel is stored as a recently used colour if possible, and otherwise as the difference from a guess made from the pixels above and to the left; lines of the same colour are followed down the picture. Everything is then arithmetic coded.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PIC2>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PIC2), CC0
- <https://github.com/jasper-software/xv/blob/main/src/xvpic2.c>
- [wuimg: `src/lib/pic2.c` line 29](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/pic2.c#L29)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 341
- <https://www.ikemo.to/xv-jp-extension/e/pic2.html>
