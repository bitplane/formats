---
id: brother-bas-sew
name: "Brother BAS sewing data"
also_known_as: ["SEW"]
kinds: ["vector"]
extensions: ["sew"]
mime_types: []
platforms: ["Windows"]
developers: ["Brother"]
first_released: "<=2019"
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

# Brother BAS sewing data

Sewing data with the ending `.sew` for Brother's BAS machines, industrial machines that sew a stored pattern onto the work. It is not the `.sew` of Janome, Elna and Kenmore home machines, which is far more common: Embird lists the two apart.

## How to recognise it

The names help. By Brother's manuals the machines look for sewing data as `ISMS0***.SEW`, where the stars are the number of the program, in a folder such as `\BROTHER\ISM\ISMDH**\` on an SD card or USB stick. No mark inside the file that tells it from Janome's `.sew` was found.

## Versions and variants

- `ISMS0***.SEW`: sewing data
- `ISMCYC**.SEW`: a cycle program. It has the same ending, but it is listed as another kind of data
- `ISMS0***.EMB`: also listed as sewing data, for the BAS H and J series

## What opens it

| Program | What it does |
|---|---|
| [PS-300B](https://industrialsewingmachine.global.brother/en-ap/upgrade) (Brother, Windows, closed) | makes and changes sewing patterns, and exports SEW files |
| BAS machines of the H and J series | sew it. The J series can draw patterns on its own panel, and opens `.sew` files there with limits |
| [Embird](https://www.embird.net/sw/embird/formats.htm) | in its list of formats, as "SEW Brother BAS" |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Embird's list of formats](https://www.embird.net/sw/embird/formats.htm): the name only

Two searches found no layout and no open reader.
- [Brother: BAS H series, LCD panel](http://download.brother.com/pub/com/ism/pdf/bash_panel.pdf), 2015 to 2019: chapter 3-2 has the names of files and folders
- [Brother: BAS J series, programmer](https://industrialsewingmachine.global.brother/-/media/ap2/ism/pdf/manual-download/bas_j-series_programmer-instruction-manual_en_210818.pdf?rev=-1), 2021: names of files, and what can be done with a `.sew` file on the machine
- [Brother: changes in PS-300B](https://industrialsewingmachine.global.brother/en-ap/upgrade): what each version added

## Samples

None recorded yet.

## Original software

- [Brother PS-300B, upgrade 2.66](https://industrialsewingmachine.global.brother/en-ap/upgrade), for Windows 7 to 11. The page offers it as an upgrade "from any versions", and says that it installs without the CD-ROM. The program shows a "KeyID"; whether it runs without a key was not found

It was not downloaded for this page.

## Related formats

[Janome's `.sew` files](../j/janome-sew-embroidery.md), also listed for Elna, New Home and Kenmore, have the same ending and are another format.

## Technical specification

No description of the layout was found.

## Open questions and notes

- Embird's list doesn't say which BAS machines it means.

## Sources

- Date: the manual of the H series was printed from 2015 to 2019. The format may well be older
- [Embird's list of formats](https://www.embird.net/sw/embird/formats.htm)
- [Brother: BAS H series, LCD panel](http://download.brother.com/pub/com/ism/pdf/bash_panel.pdf)
- [Brother: BAS J series, programmer](https://industrialsewingmachine.global.brother/-/media/ap2/ism/pdf/manual-download/bas_j-series_programmer-instruction-manual_en_210818.pdf?rev=-1)
- [Brother: PS-300B upgrade](https://industrialsewingmachine.global.brother/en-ap/upgrade)
