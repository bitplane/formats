---
id: stitch-rxp-pattern
name: "X-Stitch Designer and Stitch R-XP pattern (PT5, PT6, PT7, RXT)"
also_known_as: ["PT5", "PT6", "PT7", "JGG", "RXT"]
kinds: ["vector"]
extensions: ["pt5", "pt6", "pt7", "jgg", "rxt"]
mime_types: []
platforms: ["Windows"]
developers: ["ILSoft"]
first_released: "<=2007"
date_basis: "sourced limit: the date of the oldest description"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "samples", "reverse engineering"]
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
| [Stitch R-XP](https://www.ilsoft.co.uk/stitch-r-xp) (Windows) | makes and prints charts, and [loads `.pt6`](http://web.archive.org/web/20070701023225/http://www.stitchrxp.co.uk:80/faq/index.htm) |
| [myriaCross](https://web.archive.org/web/20161225020521/http://myriacross.com/ChangesEdt-en.pdf) (Windows) | reads `.pt5`, `.pt6`, `.pt7`, `.jgg` and `.rxt` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

Two searches found no layout and no open reader.

## Samples

None recorded yet.

## Original software

- [Stitch R-XP: shop page](https://www.ilsoft.co.uk/stitch-r-xp) (not checked: the site's certificate has run out). A [copy of 2021](http://web.archive.org/web/20210926070636/http://www.ilsoft.co.uk/stitch-r-xp) sells it as a download, for Windows 98 to 10
- [Demo of Stitch R-XP](http://web.archive.org/web/20130729054141/http://www.stitchrxp.co.uk/downloads/demosetup.zip) (2.9 MB, copy of 2013), in the web archive. Its [page](http://web.archive.org/web/20070701023122/http://www.stitchrxp.co.uk:80/downloads/index.htm) says that saving and printing are switched off
- Demos of two older programs by ILSoft, [Stitch 2000](http://web.archive.org/web/20010419104138/http://www.ilsoft.co.uk:80/demos/st2kdemo.exe) (2.7 MB) and [X Stitch Designer Premium Plus](http://web.archive.org/web/20010418220202/http://www.ilsoft.co.uk:80/demos/ppsetup.exe) (2.8 MB). On a [page of 2000](http://web.archive.org/web/20000307214336/http://www.ilsoft.co.uk:80/craft/demos.html) they are for Windows 95 and 98, and can't save, export or print. Which endings they have isn't told

None of them was run for this page.

## Related formats

- [Jane Greenoff's Cross Stitch Designer pattern](../j/jane-greenoff-cross-stitch.md): an earlier program under that name. Its `.pat` files also have the number 3 and then a program's name at the start, and their layout is mostly known. That makes them a good place to start from, but no source says that the rest is alike

## Technical specification

No description of the layout was found.

## Open questions and notes

- Which version of which program wrote `.pt5` and `.pt7` isn't told.
- Who made X-Stitch Designer Gold isn't told by the sources here. ILSoft had a program with the name [X Stitch Designer Premium Plus](http://web.archive.org/web/20000307214336/http://www.ilsoft.co.uk:80/craft/demos.html) in 2000.

## Sources

- Date: <http://web.archive.org/web/20070701023225/http://www.stitchrxp.co.uk:80/faq/index.htm> (copy of 1 July 2007, names `.pt6`; no date for the others)
- [Stitch R-XP: shop page](https://www.ilsoft.co.uk/stitch-r-xp)
- [myriaCross: changes to the viewer](https://web.archive.org/web/20100906202824/http://www.myriacross.com:80/history-qv-en.html): `.pt6` and `.jgg`, with the programs' names
- [myriaCross: changes to the editor](https://web.archive.org/web/20161225020521/http://myriacross.com/ChangesEdt-en.pdf): the full list, and `.rxt`
- [TrID: definition for `.rxt`](https://github.com/Papyrus7914/TrId2-file-type-identifier/blob/04ad7159f266b5e94de2215ea876a8b6a8fef49f/database/%28rxt%29%20%28application_octet-stream%29%20X-Stitch%20Designer%20Gold%20Template.yaml)
- Stitch R-XP's old site: [downloads](http://web.archive.org/web/20070701023122/http://www.stitchrxp.co.uk:80/downloads/index.htm) and [questions and answers](http://web.archive.org/web/20070701023225/http://www.stitchrxp.co.uk:80/faq/index.htm)
- ILSoft: [demos in 2000](http://web.archive.org/web/20000307214336/http://www.ilsoft.co.uk:80/craft/demos.html) and [shop page in 2021](http://web.archive.org/web/20210926070636/http://www.ilsoft.co.uk/stitch-r-xp)
