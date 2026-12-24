---
id: proel-embroidery
name: "Proel PUM, PMU and ARC embroidery"
also_known_as: ["PUM", "PMU", "ARC", "ProFlex", "ProWin"]
kinds: ["vector"]
extensions: ["pum", "pmu", "arc"]
mime_types: []
platforms: []
developers: ["Proel"]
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
needs: ["date", "specification", "documentation", "original software", "reverse engineering"]
---

# Proel PUM, PMU and ARC embroidery

Files of embroidery programs by Proel, now Proel TSI. `.pum` belongs to ProFlex and `.pmu` to ProWin. Whether they are alike isn't known.

## How to recognise it

Only the endings are known. `.pmu` is also named as a file for Brother's [decorative stitches](../b/brother-pmv-stitch.md).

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

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wilcom EmbroideryStudio: supported machine file formats](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-7.htm)

Two searches found no layout and no open reader.

## Samples

- [EmbroidePy samples](https://github.com/EmbroidePy/samples/tree/6e65f1ae8599b1e04d3e082aae1b86abed52ec9e) (MIT): 5 files of each, made with Wilcom. The same five designs are there in many other formats

## Original software

- Proel's ProFlex and ProWin; no copies found

## Related formats

None recorded.

## Technical specification

Not known. As the samples are there in formats that are understood, it could be worked out from them.

## Open questions and notes

- The Spanish table calls all three working files. Wilcom has `.pum` and `.pmu` among the machine files.

## Sources

- Date: not found
- [Wilcom EmbroideryStudio: supported machine file formats](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-7.htm)
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm)
- [Spanish table of embroidery formats](https://mibordadora.blogspot.com/2021/04/formatos-de-archivo-para-maquinas-de.html)
