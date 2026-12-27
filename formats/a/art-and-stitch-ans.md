---
id: art-and-stitch-ans
name: "Art and Stitch design (ANS)"
also_known_as: ["ANS"]
kinds: ["vector"]
extensions: ["ans"]
mime_types: []
platforms: ["Windows"]
developers: ["Loes van der Heijden"]
first_released: ">=2010"
date_basis: "sourced limit: the year of the first version of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "reverse engineering"]
---

# Art and Stitch design (ANS)

The working file of Art and Stitch, a Windows program by Loes van der Heijden for drawing quilting designs, and embroidery designs with an added module. It keeps the drawing. The files for the machines, which are saved from it, keep only the path or the stitches, so the maker tells users to go back to the `.ans` file to change a design.

## How to recognise it

No signature is described. The few files looked at were binary and had a small picture of the design inside, a Windows bitmap that starts with `BM`.

## Versions and variants

| Version of the program | Date |
|---|---|
| 1.0 | 24 April 2010 |
| 2.0, with the embroidery module | 7 November 2012 |
| 3.0 | 29 March 2014 |
| 4.0 | October 2015 |
| [7.0, build 3756](https://artandstitch.com/download/dwnld/ans_versionhistory7_0.pdf) | April 2021 |

The [list of changes](https://cdn.sewingmachinesplus.com/media/products/handi_quilter/hq-qm20807-artnstitch-software/moreinfo/artandstitch_versionhistory.pdf) doesn't say if the file changed with them.

## What opens it

| Program | What it does |
|---|---|
| [Art and Stitch](https://cdn.sewingmachinesplus.com/media/products/handi_quilter/hq-qm20807-artnstitch-software/moreinfo/artandstitch_versionhistory.pdf) (Windows) | reads and writes |
| [Pro-Stitcher Designer](https://prostitcher.com/prostitcher-designer/) (Handi Quilter) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [What is new in version 7.0](https://artandstitch.com/download/dwnld/ans_versionhistory7_0.pdf) (April 2021, PDF)
- [Files that version 7 opens and saves](https://artandstitch.com/requirements.htm), as pictures of its menus

Two searches found no layout and no open reader.

## Samples

- [Stitchables](https://github.com/kohai-ut/Stitchables/tree/e4e56a2d6f1c26fdfbaf8b65d705926d95fcc5ea) (CC BY-SA): 19 quilting designs, each also as SVG and in other quilting formats

## Original software

[Art and Stitch PLUS 7.0](https://www.artandstitch.com/) is still [sold](https://artandstitch.com/purchase.htm). It needs [64-bit Windows 11](https://artandstitch.com/requirements.htm), and is registered with a number. There is a trial that can't save, but it has to be [asked for by e-mail](https://artandstitch.com/download/dwnldform_trial.htm).

The program was not downloaded for this page.

## Related formats

- [Statler QLI](../s/statler-qli.md), [IntelliQuilter](../i/intelliquilter-iqp.md) and [Pro-Stitcher HQF](../p/pro-stitcher-hqf.md): paths for machines that the program saves

## Technical specification

No description of the layout was found. In a few sample files the picture was 90 × 90 pixels with 24 bits each. In the one looked at more closely it began at offset 165.

## Open questions and notes

- [ANSI art](../a/ansi-art.md) also uses `.ans`. That is a text for an old computer screen, with escape codes.

## Sources

- Date: <https://cdn.sewingmachinesplus.com/media/products/handi_quilter/hq-qm20807-artnstitch-software/moreinfo/artandstitch_versionhistory.pdf> (version 1.0 of 24 April 2010, "first version of Art and Stitch released")
- [Pro-Stitcher Designer](https://prostitcher.com/prostitcher-designer/)
- [Art and Stitch](https://www.artandstitch.com/): [requirements](https://artandstitch.com/requirements.htm), [purchase](https://artandstitch.com/purchase.htm), [trial](https://artandstitch.com/download/dwnldform_trial.htm) and [version 7.0](https://artandstitch.com/download/dwnld/ans_versionhistory7_0.pdf)
