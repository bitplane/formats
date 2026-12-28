---
id: painter-color-set
name: "Painter color set"
also_known_as: ["PCS", "Color Set"]
kinds: ["raster"]
extensions: ["pcs", "txt"]
mime_types: []
platforms: ["Classic Mac OS", "Windows"]
developers: ["Fractal Design"]
first_released: "<=1993"
date_basis: "sourced limit: a file on the Painter 3 Extras CD; 1993-04"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "documentation only"
status: researched
needs: ["date", "software that opens it"]
---

# Painter color set

A palette of Fractal Design Painter, a paint program. It is a text file with a list of named colours, and it also says how the window with the colours is laid out. When Painter starts, it reads the default set, which is called `Painter Colors` on the Mac and `PAINTER.PCS` on Windows.

## How to recognise it

A text file that begins with the word `ROWS` and a space. After it come `COLS`, `WIDTH`, `HEIGHT`, `TEXTHEIGHT` and `SPACING`, and then lines that begin with `R:`. TrID also has the first word, from 11 files.

The ending is `.pcs` or `.txt`. On the Mac the file type is `TEXT` and the creator is `FSX3`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Fractal Design Painter (Windows and Mac, closed) | the program itself; any text editor can change the file |

## Documentation

- "Color Set Text File Syntax" by Mark Zimmer of Fractal Design, Painter Tech Note #1. It is the first part of `REFERENZ/TECHNOTE.PDF` on the disc of [Painter 4](https://archive.org/details/fractaldesignpainter4_pa40cd2) and of `DOCUMENT/TECHNOTE.PDF` on that of [Painter 5](https://archive.org/details/fractaldesignpainter5_pa50cd1)
- "Exchanging files between Macintosh and Windows", `DOCUMENT/EXCHANGE.PDF` on the disc of Painter 5: ending and Mac type
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/pcs-fdp.trid.xml)

## Samples

- [Painter 3 Extras CD](https://archive.org/details/fractaldesignpainter3extrascd_pa31d1) (1994): 25 files in `GOODIES/COLORSET`, for example [`GRAYSCAL.TXT`](https://archive.org/download/fractaldesignpainter3extrascd_pa31d1/Fractal%20Design%20Painter%203%20Extras%20CD%20WIN-MAC%20%28PA-3.1-CD1%29%28Fractal%20Design%20Corporation%29%281994%29.iso/GOODIES%2FCOLORSET%2FGRAYSCAL.TXT) with 15 greys
- [Painter 4](https://archive.org/details/fractaldesignpainter4_pa40cd2) (1995): 25 files with the same names in `GOODIES/COLORS`
- [Painter 5](https://archive.org/details/fractaldesignpainter5_pa50cd1) (1997): 39 files in `STUFF/COLORS`

## Original software

- [Painter 3](https://archive.org/details/fdp-2.0) (1994), Windows, an image of the installer
- [Painter 4](https://archive.org/details/fractaldesignpainter4_pa40cd2) (1995), Windows and Mac
- [Painter 5](https://archive.org/details/fractaldesignpainter5_pa50cd1) (1997), Windows and Mac

None of them was opened for this page.

## Related formats

- [Painter RIFF](../p/painter-riff.md): the pictures of the program
- [Fractal Design Painter frisket and other libraries](../p/painter-frisket.md): its other libraries, with a table of all file kinds
- [Corel palette](../c/corel-palette.md): palettes of the company that owned Painter later

## Technical specification

From the tech note. Each line is a format line or a colour line. A format line is a word and a decimal number.

| Word | Meaning |
|---|---|
| `ROWS`, `COLS` | how many rows and columns of colours the window shows |
| `WIDTH`, `HEIGHT` | size of one patch of colour in pixels |
| `TEXTHEIGHT` | pixels left for the name under the patch; 0 for no names, 12 for 9-point Geneva |
| `SPACING` | pixels between the patches |

A colour line gives red, green and blue, each from 0 to 255, then a space and a name of up to 31 characters:

    R: 059, G:033, B:023 YR-5M

The punctuation has to be there. Letters can be small or capital, zeros in front can be left out, and spaces can be added, but not inside a number.

## Open questions and notes

None recorded yet.

## Sources

- Date: `PAINTER.TXT` in `GOODIES/COLORSET` on the [Painter 3 Extras CD](https://archive.org/details/fractaldesignpainter3extrascd_pa31d1) is dated 12 April 1993
- `TECHNOTE.PDF` on the [Painter 4 disc](https://archive.org/details/fractaldesignpainter4_pa40cd2)
- `EXCHANGE.PDF` on the [Painter 5 disc](https://archive.org/details/fractaldesignpainter5_pa50cd1)
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/pcs-fdp.trid.xml)
