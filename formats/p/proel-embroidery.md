---
id: proel-embroidery
name: "Proel PUM, PMU and ARC embroidery"
also_known_as: ["PUM", "PMU", "ARC", "ProFlex", "ProWin"]
kinds: ["vector"]
extensions: ["pum", "pmu", "arc"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Proel"]
first_released: "<=2002"
date_basis: "sourced limit: the oldest list found that names it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "original software", "samples"]
---

# Proel PUM, PMU and ARC embroidery

Files of embroidery programs by Proel, now Proel TSI. `.pum` belongs to ProFlex and `.pmu` to ProWin. They are two different formats, though both are lists of moves.

No published layout was found. **The layouts of `.pum` and `.pmu` below are our own reading** of five files of each, all written by Wilcom. Nothing is known about the inside of `.arc`.

## How to recognise it

From five files of each, all written by Wilcom:

- `.pum`: starts with the text `0000`, has `NNNNN` at hex E8 and `5N1` at hex 14C. The first record, at hex 200, is `05 00 80`, and the file ends with `06 00 80`. Its length is 512 bytes and 3 for each record.
- `.pmu`: starts with `01 00 00 00`, has hex `3C` at 14 and `2A2C` at 18 (both 4 bytes, low byte first), and a whole BMP picture, from the letters `BM`, at hex 436.

`.pmu` is also named as a file for Brother's [decorative stitches](../b/brother-pmv-stitch.md).

## Versions and variants

| Ending | Program | Wilcom |
|---|---|---|
| `.pum` | ProFlex; "Proel DOS" in a [Spanish table](https://mibordadora.blogspot.com/2021/04/formatos-de-archivo-para-maquinas-de.html) | reads |
| `.pmu` | ProWin | reads and writes |
| `.arc` | not said. Only the Spanish table has it, as "arco", which looks like a translation of `arc` | not in the list |

## What opens it

| Program | What it does |
|---|---|
| [Wilcom EmbroideryStudio](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-7.htm) | reads both, writes `.pmu` |
| [Embird](https://www.embird.net/sw/embird/formats.htm) | lists `.pum` |

This comes from the makers' own lists, and was not tried. The sample set has `.pum` files named after Wilcom, although the list gives it as read only.

## Documentation

- [Wilcom EmbroideryStudio: supported machine file formats](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-7.htm)

Two searches found no layout and no open reader.

## Samples

- [EmbroidePy samples](https://github.com/EmbroidePy/samples/tree/6e65f1ae8599b1e04d3e082aae1b86abed52ec9e) (MIT): 5 files of each, made with Wilcom. The same five designs are there in many other formats. Opened here, and used for the layouts below

## Original software

Proel's ProFlex, for DOS, and ProWin. No copies of either were found.

Their follower Millennium is still sold by Proel TSI. The trial of Millennium X is on its [download page](https://win.proelembroiderysoftware.com/download/MX/Download.aspx) (not checked: the site refuses automated readers). Whether it reads `.pum` and `.pmu` isn't said. A customer on [Proel's page](https://www.proeltsi.com/en/proelembroiderysoftwareen) calls Millennium the natural development of ProWin.

None of them was opened for this page.

## Related formats

None recorded.

## Technical specification

This is our own reading, for files as Wilcom writes them. All numbers have the low byte first. Places are in hex.

### PUM

| Place | Length | Content |
|---|---|---|
| 0 | 4 | the text `0000` |
| 4 | 4 | number of records, with the start and the end |
| 8 | 2 × 4 | left, bottom, right and top of the design from the starting point, in 0.1 mm; up is positive |
| 10 | 2 × 2 | x and y of the last point, the same way |
| 14 | 2 | 127, perhaps the longest step |
| 16 | | zeros |
| 78 | 68 | spaces |
| E0 | 4 | zeros |
| E4 | 4 | number of stops to change the thread |
| E8 | 5 | the text `NNNNN`, meaning not known; then zeros |
| 14C | 3 | the text `5N1`, meaning not known; then zeros |
| 177 | 89 | spaces |
| 200 | 3 each | records |

A record is a distance in x, a distance in y (0 to 127, in 0.1 mm) and a byte of flags:

| Flags | Meaning |
|---|---|
| `01` | down, not up |
| `02` | left, not right |
| `20` | a jump, without a stitch |
| `80` | a command, not a move. The first byte tells which: 5 is the start, 1 a stop to change the thread, 6 the end. The second is 0 |

No colours are stored. The files have no command to cut the thread, not even for the design that has two cuts as `.pmu` and EXP.

### PMU

| Place | Length | Content |
|---|---|---|
| 0 | 1 | 1; then zeros |
| 9 | 4 | hex 436, where the picture starts |
| 14 | 4 | hex 3C, where the table of blocks starts |
| 18 | 4 | hex 2A2C, where the records start |
| 3C | 4 × 8 | where eight blocks start: A0, E6, 104, 1CC, 1E0, 276, 400 and 433 |
| A0 | 4 | number of records |
| A4 | 4 | 127, perhaps the longest step |
| BD | 1 | 1, meaning not known |
| BE | 1 | number of the first colour |
| E6 | 5 | hex `0F 27 06 07 01`, meaning not known. The first two bytes make 9999 |
| 104 | 3 | hex `0D 07 27`, meaning not known |
| 413 | 4 | number of stops to change the thread |
| 433 | 3 | hex `01 00 0F`. Perhaps `0F` is the colour of the background, as the picture has colour 15 (white) there |
| 436 | 25F6 | a BMP picture of the design, 96 × 90 pixels, 256 colours |
| 2A2C | 5 each | records |

All other bytes before the picture are 0.

A record is a distance in x, a distance in y and a byte of flags. The distances are signed 2-byte numbers in 0.001 mm, up is positive. In these files each is a multiple of 0.1 mm and none is over 12.7 mm.

| Flags | Meaning |
|---|---|
| `00` | a stitch |
| `20` | a jump |
| `80` | a command: 1 in place of x is a stop to change the thread, with the number of the next colour in place of y; 12 is a cut, with 0 |

The colour numbers point into the palette of the picture, which is the same in all five files. There is no end mark: the records run to the end of the file.

**The last stitch is missing** in all five `.pmu` files: each has every record of its `.pum` twin but the last. No other place in the file changes in a way that could hold it. It is probably a fault of the Wilcom program, so don't take it for part of the format.

### What was tested

All five files of each were compared with the DST and EXP files that Wilcom wrote for the same designs. The rules were worked out on two designs; the headers and records of the other three had been looked at, but weren't used for the rules.

- `.pum`: all 345 stitches of the EXP files are there, in the same order as the stops, with no difference in place. The box, the last point and both counts in the header are right.
- `.pmu`: the same for all but the last stitch of each design. Both counts are right, and the picture uses exactly the colours that the records name.
- Every byte was read, or held to the one value that it has in all five files.

## Open questions and notes

- The layouts are proven for files of Wilcom only. A file from ProFlex or ProWin would show what the fixed bytes are for, whether `.pum` can hold cuts, and whether the end is missing there too.
- In `.pmu`, whether there are other palettes, sizes of picture or commands isn't known.
- The Spanish table calls all three working files. Wilcom has `.pum` and `.pmu` among the machine files.
- Proel began in 1977 and showed its first system for Schiffli machines in 1984. Version III of Millennium came out in 1999, says the [maker's story](https://www.proeltsi.com/en/story). So `.pum` and `.pmu` are probably older than 2009.

## Sources

- Date: <http://web.archive.org/web/20060820055949/http://www.wilcom.com.au/support/truesizer/faq_detail.cfm?id=179> (Wilcom, 23 October 2002: the formats of TrueSizer 7.1, with ".PMU (Proel)" and ".PUM (Proel DOS)")
- The ten sample files, for the layouts
- [Wilcom EmbroideryStudio: supported machine file formats](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-7.htm)
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm)
- [Spanish table of embroidery formats](https://mibordadora.blogspot.com/2021/04/formatos-de-archivo-para-maquinas-de.html)
- [Proel TSI: story](https://www.proeltsi.com/en/story), [embroidery software](https://www.proelembroiderysoftware.com/en) and [customers' words](https://www.proeltsi.com/en/proelembroiderysoftwareen)
- [Embird: file formats, copy of 15 December 2009](http://web.archive.org/web/20091215120803/http://www.embird.net:80/sw/embird/formats.htm)
