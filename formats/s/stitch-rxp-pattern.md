---
id: stitch-rxp-pattern
name: "X-Stitch Designer and Stitch R-XP pattern (PT5, PT6, PT7, RXT)"
also_known_as: ["PT5", "PT6", "PT7", "JGG", "RXT"]
kinds: ["vector"]
extensions: ["pt5", "pt6", "pt7", "jgg", "rxt"]
mime_types: []
platforms: ["Windows"]
developers: ["ILSoft"]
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
needs: ["date", "specification", "samples", "original software", "reverse engineering"]
---

# X-Stitch Designer and Stitch R-XP pattern (PT5, PT6, PT7, RXT)

The cross stitch charts of X-Stitch Designer Gold and Stitch R-XP, both for Windows. Stitch R-XP is by ILSoft. It has whole and part stitches, beads, French knots, back stitches and stitches of one's own, up to 200 threads, and a chart of up to 1000 × 1000.

## How to recognise it

A template (`.rxt`) starts with the bytes `03 00 00 00` and the text `X-Stitch Designer Gold`. This comes from TrID's definition, which is made by comparing files. For the patterns only the endings are known.

## Versions and variants

| Ending | What it is |
|---|---|
| `.pt5` | a pattern, in myriaCross's list with the two below |
| `.pt6` | a pattern of X-Stitch Designer Gold |
| `.pt7` | a pattern |
| `.jgg` | a pattern of Jane Greenoff's Cross Stitch Designer Gold |
| `.rxt` | a template of Stitch R-XP |

myriaCross names them together, as "X-Stitch/Jane Greenoff/Stitch R-XP patterns".

## What opens it

| Program | What it does |
|---|---|
| [Stitch R-XP](https://www.ilsoft.co.uk/stitch-r-xp) (Windows) | makes and prints charts |
| [myriaCross](https://web.archive.org/web/20161225020521/http://myriacross.com/ChangesEdt-en.pdf) (Windows) | reads `.pt5`, `.pt6`, `.pt7`, `.jgg` and `.rxt` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

Two searches found no layout and no open reader.

## Samples

None recorded yet.

## Original software

- [Stitch R-XP: shop page](https://www.ilsoft.co.uk/stitch-r-xp). It is sold

## Related formats

- [Jane Greenoff's Cross Stitch Designer pattern](../j/jane-greenoff-cross-stitch.md): an earlier program under that name. Its `.pat` files also have the number 3 and then a program's name at the start, and their layout is mostly known. That makes them a good place to start from, but no source says that the rest is alike

## Technical specification

No description of the layout was found.

## Open questions and notes

- Which version of which program wrote `.pt5` and `.pt7` isn't told.
- Who made X-Stitch Designer Gold isn't told by the sources here.

## Sources

- Date: not found
- [Stitch R-XP: shop page](https://www.ilsoft.co.uk/stitch-r-xp)
- [myriaCross: changes to the viewer](https://web.archive.org/web/20100906202824/http://www.myriacross.com:80/history-qv-en.html): `.pt6` and `.jgg`, with the programs' names
- [myriaCross: changes to the editor](https://web.archive.org/web/20161225020521/http://myriacross.com/ChangesEdt-en.pdf): the full list, and `.rxt`
- [TrID: definition for `.rxt`](https://github.com/Papyrus7914/TrId2-file-type-identifier/blob/04ad7159f266b5e94de2215ea876a8b6a8fef49f/database/%28rxt%29%20%28application_octet-stream%29%20X-Stitch%20Designer%20Gold%20Template.yaml)
