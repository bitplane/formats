---
id: janome-clf-embroidery
name: "Janome CLF embroidery layout"
also_known_as: ["CLF"]
kinds: ["vector"]
extensions: ["clf"]
mime_types: []
platforms: ["Windows"]
developers: ["Janome"]
first_released: "<=2019"
date_basis: "sourced limit: the date of the oldest samples"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification", "original software", "reverse engineering"]
---

# Janome CLF embroidery layout

The layout file of Customizer 11000, a Windows program by Janome for its embroidery machines. It keeps a design as it was put together, with the place of every pattern and every text, so that it can be changed later. A design made from a colour picture keeps its line drawing too. The stitches for the machine go into a `.jef` file, which the program can't take apart again.

## How to recognise it

Only the ending is known. All the samples are between 68,484 and 68,712 bytes long, though the designs differ, so a large part of the file is probably the same in each.

## Versions and variants

None recorded. The manual names other layout files that the program opens: `.caf`, `.arf` and `.arr`.

## What opens it

| Program | What it does |
|---|---|
| [Customizer 11000](https://lawinsider.com/ja/contracts/XvTsrdDazN) (Janome, Windows) | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Janome: Customizer 11000, saving designs](https://janome.com/learn/software-lessons/customizer-11000/customizer-11000---saving-designs) (not checked: the site refuses automated readers)

One search found no layout and no open reader.
- [Janome: Customizer 11000 Ver. 1.2, manual](https://lawinsider.com/ja/contracts/XvTsrdDazN), in Japanese: section 3-6 is about saving

## Samples

- [EmbroidePy sample set](https://github.com/EmbroidePy/samples/tree/6e65f1ae8599b1e04d3e082aae1b86abed52ec9e) (MIT licence): four files. The same designs are there in many other formats. Not opened here.

## Original software

Customizer 11000 is the program to look for. It was sold on a CD, and its manual names Windows Me, 2000, XP and Vista. No copy was found. An older relative is [Customizer 10000 Plus](https://archive.org/details/c-10-kplusinstruction); whether it knows `.clf` is not known. The still older discs [Customizer 2000](https://archive.org/details/c-2-k-11) and [Personalizer 2000](https://archive.org/details/p-2-k) of 1999 have no `.clf` file among their designs.

It was not opened for this page.

## Related formats

- [Janome JEF](../j/janome-jef-embroidery.md): Janome's embroidery patterns

## Technical specification

No description of the layout was found.

## Open questions and notes

- Which program wrote the samples is not said.

## Sources

- Date: the samples were put on GitHub in July 2019. The program runs on Windows Me to Vista, so the format is probably older
- [Janome: Customizer 11000, saving designs](https://janome.com/learn/software-lessons/customizer-11000/customizer-11000---saving-designs)
- [Janome: Customizer 11000 Ver. 1.2, manual](https://lawinsider.com/ja/contracts/XvTsrdDazN) (Japanese)
- [EmbroidePy samples: list of changes](https://github.com/EmbroidePy/samples/commits)
