---
id: gameexchange
name: "GameExchange 2"
also_known_as: ["GX2"]
kinds: ["3D model or scene", "animation"]
extensions: ["grp", "gaf", "gof", "gbf", "gmf", "gcf", "glf", "gsf"]
mime_types: []
platforms: ["SGI IRIX", "Windows"]
developers: ["Nichimen", "IZware"]
first_released: "<=2004"
date_basis: "sourced limit: version 2.70 of 3D Object Converter, May 2004"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "date"]
---

# GameExchange 2

A set of text files for handing 3D models and movements from N-World and Mirai to games. PowerAnimator and older versions of Maya could write it too.

## How to recognise it

Plain text, spread over several files that belong together. The endings tell them apart, see the table below.

## Versions and variants

| Version | Note |
|---|---|
| 1 | not read by Okino's importer |
| 2.01 and older | has a mistake in the normals |
| 2.1 | the last one that Okino names |

## What opens it

| Program | What it does |
|---|---|
| N-World, Mirai (closed) | the programs it belongs to |
| PolyTrans, NuGraf (Windows, closed) | read and write it |
| 3D Object Converter (Windows, closed) | reads the bodies (`.gbf`), by its history |

## Documentation

- [Okino's importer](https://www.okino.com/conv/imp_gx.htm)
- [Okino's exporter](https://www.okino.com/conv/exp_gx.htm)
- [History of 3D Object Converter](http://3dconverter.synology.me/3doc/history-h.html)

## Samples

None recorded yet.

## Original software

- [N-World 3.2](https://archive.org/details/nichimen-n-world-3.2-irix) by Nichimen, for SGI IRIX. It was not opened for this page.
- [Mirai 1.0](https://archive.org/details/mirai-1.0-irix) by Nichimen, for SGI IRIX. Perhaps a changed copy: the name of the file says "working"; no unchanged copy was found. It was not opened for this page.
- [Mirai 1.1 SP2](https://archive.org/details/izware_mirai_1.1sp2) by IZware, for Windows, October 2000. Changed copy: its description points to instructions by the group X-Force; no unchanged copy was found. It was not opened for this page.

## Related formats

- [Nendo model](../n/nendo-model.md): another program of the same family

## Technical specification

| Ending | Content |
|---|---|
| `.grp` | main file |
| `.gof` | objects and where they stand |
| `.gbf` | bodies, that is the geometry |
| `.gmf` | materials |
| `.gaf` | movements |
| `.gsf` | skeletons |
| `.gcf` | cameras |
| `.glf` | lights |

The order of the values inside is set by template files, `exchange2.llr` and `exchange2.dfa`.

## Open questions and notes

None recorded yet.

## Sources

- [Okino's importer](https://www.okino.com/conv/imp_gx.htm)
- [Okino's exporter](https://www.okino.com/conv/exp_gx.htm)
- [History of 3D Object Converter](http://3dconverter.synology.me/3doc/history-h.html)
