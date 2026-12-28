---
id: hp-gl
name: "HP-GL"
also_known_as: []
kinds: ["vector"]
extensions: ["hpgl", "hpg", "hgl", "plt"]
mime_types: []
platforms: []
developers: ["Hewlett-Packard"]
first_released: "1977"
date_basis: "sourced"
registry_ids:
  just_solve: "HP-GL"
  pronom: ["x-fmt/83", "x-fmt/293", "fmt/1174"]
  wikidata: []
  loc: []
  dexvert: ["hpgl"]
opened_by: "library"
status: researched
needs: []
---

# HP-GL

HP-GL (Hewlett-Packard Graphics Language, also spelled HPGL) is a printer control language developed by Hewlett-Packard. It is supported by many plotters and some printers. The newer version of it is known as HP-GL/2.

## How to recognise it

Names other tools give it: `Hewlett-Packard Graphics Language`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Hewlett Packard Graphics Language | not given | [x-fmt/293](https://pronom.nationalarchives.gov.uk/x-fmt/293) |
| Hewlett Packard Vector Graphic Plotter File | not given | [x-fmt/83](https://pronom.nationalarchives.gov.uk/x-fmt/83) |
| Hewlett Packard Graphics Language | 2 | [fmt/1174](https://pronom.nationalarchives.gov.uk/fmt/1174) |

| Version | Date | What changed | Source |
|---|---|---|---|
| HP-GL | 1977 | first used with the plotter HP 9872 | [Wikipedia: HP-GL](https://en.wikipedia.org/wiki/HP-GL) |
| HP-GL/2 | <=1990 | line widths, and a binary form | [Wikipedia: HP-GL](https://en.wikipedia.org/wiki/HP-GL) |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads, with conditions |
| XnView | needs a closed or Windows-only part |
| viewCompanion (run by dexvert, win7) | another old program |
| canvas (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [PloView](http://www.isoplotec.co.jp/eploview.htm)
- [hpgl2ps](http://ftp.funet.fi/index/graphics/packages/hpgl2ps/hpgl2ps.tar.Z)

## Documentation

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/HPGL)
- [The HP-GL/2 and HP RTL Reference Guide (draft 2)](http://www.hpmuseum.net/document.php?catfile=213)
- [Using HPGL as a drawing interchange media](http://paulbourke.net/dataformats/hpgl/)
- [PloView: HP-GL Reference Guide](http://www.isoplotec.co.jp/HPGL/eHPGL.htm)
- [The HP-GL Story told by Tom Tremble](http://www.pearl-hifi.com/06_Lit_Archive/15_Mfrs_Publications/20%20-HP_Agilent/HP_7470A/HP-GL_History.pdf)
- <http://cstep.luberth.com/HPGL.pdf>

## Samples

- [hpgl2ps](http://ftp.funet.fi/index/graphics/packages/hpgl2ps/hpgl2ps.tar.Z) → *.hpgl
- [dexvert samples: hpgl](https://sembiance.com/fileFormatSamples/image/hpgl/)

## Original software

None: the files are commands for a plotter, and many programs wrote them.

## Related formats

- [Epson GL/2](../e/epson-gl2.md): Epson's version of HP-GL/2, in its laser printers

## Technical specification

A text file with short commands of two letters and numbers. `PU50,50;` lifts the pen and moves it to a point, and `PD` lowers it. One unit is 1/40 of a millimetre (Wikipedia).

## Open questions and notes

- ImageMagick only calls the outside program hp2xx
- `.plt` is also listed for sewing patterns by [Siruba](../s/siruba-plt-sewing.md)

## Sources

- Date: <https://en.wikipedia.org/wiki/HP-GL>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/HP-GL), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 184
- [dexvert: `src/format/image/hpgl.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/hpgl.js)
- [im: `config/delegates.xml.in`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/config/delegates.xml.in)
- [Wikipedia: HP-GL](https://en.wikipedia.org/wiki/HP-GL)
