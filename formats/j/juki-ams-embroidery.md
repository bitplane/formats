---
id: juki-ams-embroidery
name: "Juki AMS stitch data (M1, M2, M3)"
also_known_as: ["M1", "M2", "M3", "Juki EMS"]
kinds: ["vector"]
extensions: ["m1", "m2", "m3"]
mime_types: []
platforms: []
developers: ["Juki"]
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
needs: ["date", "samples"]
---

# Juki AMS stitch data (M1, M2, M3)

Stitch data for Juki's AMS sewing machines. There are three endings, `.m1`, `.m2` and `.m3`. Juki's own manual for the AMS-221F says that M3 is the pattern data of the older AMS-B, -C and -D series. Of the other programs looked at, only Embird lists all three; the rest know `.m3`.

No published layout was found. **The layout of `.m3` below is our own reading** of five files that one program, Wings My Editor, wrote. Nothing here is known about the inside of `.m1` and `.m2`.

## How to recognise it

Five `.m3` files from My Editor all start with these 13 bytes: seven commas, `10,0A` and a line feed (hex `2C 2C 2C 2C 2C 2C 2C 31 30 2C 30 41 0A`). Next comes `80 7D`, and the last two bytes are `80 FD`. Whether files from a Juki machine start with the same text isn't known, so don't refuse a file for that alone.

On a Juki disk the files are called `AMS00nnn.M3`, in a folder `AMS`, with the pattern number in place of `nnn`.

## Versions and variants

| Ending | Listed by |
|---|---|
| `.m1`, `.m2` | Embird |
| `.m3` | Embird, Stitch Era, DRAWings 8 PRO, My Creative Studio |

How the three differ is not known.

Juki's later machines have other files, which that manual lists beside M3: `.VDT` (vector format, made with PM-1) and `.DAT` (standard sewing format). M3 is not one of them under another name: PM-1 has to convert it to `.VDT`.

## What opens it

| Program | What it does |
|---|---|
| [Embird](https://www.embird.net/sw/embird/formats.htm) | in its list of formats, for all three; it also lists a Juki AMS floppy disk format |
| [Stitch Era](https://www.sierra-software.com/downloads/manuals/se20/emb-io-compatibility.html) (Sierra) | reads and writes `.m3` |
| [DRAWings 8 PRO](https://drawstitch.com/index.php/Products/DRAWings_8/FAQ) | writes `.m3` |
| [My Creative Studio](https://support.oesd.com/article/152-formats-supported) | reads and writes `.m3` |
| [Juki AMS-221F with the IP-500 panel](https://www.juki.co.jp/industrial_j/download_j/manual_j/ams221f/menu/ams221f/pdf/instruction_eg.pdf) | takes `.m3` files of the AMS-D series; Juki's PM-1 converts them to `.VDT` |
| Wings My Editor | wrote the sample files below |

Apart from My Editor's line, this comes from the maker's own manual, documentation or format list, and was not tried.

## Documentation

- [Embird's list of formats](https://www.embird.net/sw/embird/formats.htm)
- [Stitch Era's table of formats](https://www.sierra-software.com/downloads/manuals/se20/emb-io-compatibility.html)
- [DRAWings 8 questions and answers](https://drawstitch.com/index.php/Products/DRAWings_8/FAQ)
- [OESD: formats of My Creative Studio](https://support.oesd.com/article/152-formats-supported)

- [Juki: instruction manual of the AMS-221F](https://www.juki.co.jp/industrial_j/download_j/manual_j/ams221f/menu/ams221f/pdf/instruction_eg.pdf): which machines M3 belongs to, the file names, how to move the files. It has no layout

Two searches found no layout and no open reader.

## Samples

- [EmbroidePy sample set](https://github.com/EmbroidePy/samples/tree/6e65f1ae8599b1e04d3e082aae1b86abed52ec9e) (MIT licence): five `.m3` files, 405 to 993 bytes, made with Wings My Editor. The same five designs are there in many other formats. Opened here, and used for the layout below.

## Original software

- [Juki PM-1](https://www.juki.co.jp/industrial_e/products_e/related_e/system_e/detail.php?cd=PM-1_E), Juki's own program for making sewing data for the AMS series and other machines. Its page doesn't name the endings of its files.

## Related formats

None known.

## Technical specification

This is our own reading, for `.m3` as Wings My Editor writes it.

| Part | Length | Content |
|---|---|---|
| Text | 13 bytes | `,,,,,,,10,0A` and a line feed. The same in all five files; the meaning isn't known |
| Records | 2 bytes each | commands and moves, up to the end of the file |

If the first byte of a record is hex `80`, the record is a command:

| Record | Meaning |
|---|---|
| `80 7D` | start; the first record |
| `80 7E` | the moves that follow are jumps, without a stitch |
| `80 E1` | the moves that follow are stitches |
| `80 E0` | cut the thread |
| `80 2A` | stop, to change the thread |
| `80 FD` | end; the last record |

Any other record is a move from the last point:

| Byte | Meaning |
|---|---|
| 0 | how far to go in x. The low 7 bits are the distance, the top bit is set for left |
| 1 | the same in y; the top bit is set for down |

- One step is 0.08 mm. All distances in the samples are even numbers, so My Editor works in steps of 0.16 mm. The low bit was never set, and may mean something else in other files.
- The longest distance in either direction is 50 (4 mm). My Editor cuts a longer way into several jumps.
- `00 00` is a stitch in place. It comes at the end of some jumps.
- A cut or a stop is followed by `80 E1` and then, in all five files, by `80 7E`.
- No colours, no name and no size are stored.

**Tested on** all five files, against the DST and EXP files that the same program wrote for the same designs. Two files were used to work the layout out, three were kept back for the test. All 298 stitches are there, in the same order as the stops and cuts. No point is off by more than 0.08 mm in x or y, which is half of My Editor's step. Every byte after the text was read.

## Open questions and notes

- The layout is proven for files of My Editor only. A file from a Juki machine, or from another program, would show what the text at the start is for, whether the steps can be odd, and whether there are more commands.
- What `.m1` and `.m2` look like inside.

## Sources

- Date: no source
- [Juki: instruction manual of the AMS-221F](https://www.juki.co.jp/industrial_j/download_j/manual_j/ams221f/menu/ams221f/pdf/instruction_eg.pdf): M3 and the machines, file names, PM-1
- The five sample files, for the layout
- [Embird's list of formats](https://www.embird.net/sw/embird/formats.htm)
- [Stitch Era's table of formats](https://www.sierra-software.com/downloads/manuals/se20/emb-io-compatibility.html)
- [DRAWings 8 questions and answers](https://drawstitch.com/index.php/Products/DRAWings_8/FAQ)
- [OESD: formats of My Creative Studio](https://support.oesd.com/article/152-formats-supported)
