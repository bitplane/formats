---
id: indesign-interchange
name: "InDesign Interchange (INX)"
also_known_as: ["INX", "Adobe InDesign Interchange Document", "InCopy Interchange", "INCX", "INCD"]
kinds: ["document, catalogue or container", "vector"]
extensions: ["inx", "incx", "incd"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["Adobe"]
first_released: "2005"
date_basis: "sourced: [the file formats wiki](http://fileformats.archiveteam.org/wiki/InDesign_INX)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "second reader"]
---

# InDesign Interchange (INX)

A document of Adobe InDesign written as XML, so that an older version of the program can open it. InDesign CS2 wrote it for InDesign CS. It is a direct copy of what scripts see in the document: objects with short names of four letters, their properties, and their children. From CS4 on, Adobe replaced it with [IDML](../i/indesign-idml.md), which has readable names.

InCopy, the word processor that goes with InDesign, saved stories in the same way: `.incx` is identical to INX, by the file formats wiki. An older InCopy form has the ending `.incd`.

## How to recognise it

XML text. The first line is the XML declaration, and the second is an instruction for InDesign, such as:

`<?aid style="33" type="document" DOMVersion="4.0" buildNumber="225" featureSet="257"?>`

PRONOM looks for `<?aid style="33"`. The root element of a document is `docu`.

## Versions and variants

| `DOMVersion` | Program |
|---|---|
| `1` | InDesign CS |
| `4.0` | InDesign CS2 |

The value of `featureSet` is 256 for the Roman and 257 for the Japanese edition. Files of InCopy, GoLive and the program's libraries use the same scheme with other elements.

## What opens it

| Program | What it does |
|---|---|
| Adobe InDesign CS2 (Windows and Mac, closed) | writes and opens the files, by Adobe's guide |
| [puta-indesign](https://github.com/RSNK21/puta/blob/41120a49fc05b366aceaac0e59e2e48b7fb407d0/crates/puta-indesign/src/inx/mod.rs) (Rust, partly AI-written) | reads the elements and values and takes out the texts; tested only with files made for the test |
| [ExifTool](https://exiftool.org/) (Perl) | reads the XMP text only |

## Documentation

- [Working with INX file format](https://web.archive.org/web/20060821042511/http://partners.adobe.com/public/developer/en/indesign/sdk/working_with_inx_file_format.pdf) by Adobe (Solutions Document 10091, 8 November 2005, archive copy): header, kinds of values, outlines, order of the objects. It leaves out the list of all short names, which was in the scripting reference and in the file `ScriptingDefs.h` of the development kit.
- [File formats wiki: InDesign INX](http://fileformats.archiveteam.org/wiki/InDesign_INX) and [InCopy](http://fileformats.archiveteam.org/wiki/InCopy)
- [PRONOM: fmt/1641](https://www.nationalarchives.gov.uk/PRONOM/fmt/1641)
- [TrID's definition of `.incd`](https://mark0.net/soft-trid-deflist-i.html), made from 8 files: XML with the word `AdobeInCopy`

## Samples

None recorded yet.

## Original software

- [Adobe InDesign on Wikipedia](https://en.wikipedia.org/wiki/Adobe_InDesign)

## Related formats

- [InDesign Markup Language (IDML)](../i/indesign-idml.md): the XML form that came after it
- [Adobe InDesign document (INDD)](../i/indesign-indd.md): the binary documents of the same program

## Technical specification

All of this comes from Adobe's guide.

**Elements.** Every object of the document is an XML element, and every property is an attribute. Their names have four letters and are the ones that scripts use inside: `docu` document, `sprd` spread, `mspr` master spread, `layr` layer, `crec` rectangle, `colr` colour, `tint` tint, `grad` gradient, `gstp` stop of a gradient, `cflo` story, `txsr` range of text with one style, `pcnt` its text, `psty` and `csty` paragraph and character style, `ctbl` table, `ccel` cell.

A document lists its colours, gradients, fonts and styles first, then settings, layers, master spreads and spreads, then page items and stories. In a spread the page items stand in reverse order: the top one first.

**Values.** A value begins with a letter for its kind and an underscore:

| Letter | Kind | Example |
|---|---|---|
| `b` | yes or no | `b_t`, `b_f` |
| `c` | text | `c_Arial` |
| `s`, `l`, `L` | whole number of 16, 32 or 64 bits, in hexadecimal | `l_8c01` |
| `D`, `U` | number, and number with a unit, readable | `D_100`, `U_14` |
| `d`, `u` | the same in binary form | |
| `T`, `t` | date, readable and binary | |
| `e` | choice, named by four letters | `e_CMYK` |
| `o` | another object, by the name in its attribute `Self` | `o_u7c` |
| `f` | file | |
| `x`, `y`, `z` | list, list of objects, record; the count follows in hexadecimal | `x_4_D_75_D_5_D_100_D_0` |
| `0` | empty | |

An `r` before the letter marks a value that can only be read. An underscore inside a text is written `~sep~`. Characters that XML doesn't allow are written as an instruction: `<?ACE 18?>` is the automatic page number.

**Outlines.** The attribute `IGeo` of a page item is one list:

1. The number of parts (`l_1`).
2. For every part, the number of its points, then the points. A point begins with its kind. Kind 2 is a corner, with x and y only. Kinds 0 and 1 also have the points for the direction on the left and on the right, so four more numbers.
3. After the points of a part, `b_t` or `b_f` says whether it is open.
4. Four numbers for the box: left, top, right, bottom.
5. Six numbers for the matrix.
6. For some objects, four more numbers for the box of the picture.

An example from the guide, a rectangle:

```
x_19_l_1_l_4_l_2_D_353_D_-317_l_2_D_353_D_165_l_2_D_478_-165_l_2_D_478_D_-317_
b_f_D_353_D_-317_D_478_D_-165_D_1_D_0_D_0_D_1_D_0_D_0
```

19 is hexadecimal for 25 values. (The guide has the third point as `D_478_-165`, without the `D_`, and 165 without a minus sign in the second; both look like printing errors.)

**Colours.** `colr` has `clmd` (process or other), `clsp` (`e_CMYK`, …) and `clvl`, the list of its values. A tint names its colour in `clbs` and the percentage in `tntv`. A gradient has `grdt` (`e_axlg` = linear) and children `gstp` with a colour (`gcls`) and a place from 0 to 100 (`loca`).

**Line and filling.** In the guide's example, a rectangle names its colour of filling in `flcl` and its colour of line in `lncl`; `lnwt` is the thickness of the line. The guide doesn't explain these three, and the names are read from the example.

**Pictures.** `LnkI` is a list with the path of the linked file, its kind, size and date. Binary data is written as text in hexadecimal, ASCII85 or Base64.

## Open questions and notes

- No sample was found. The writer of puta-indesign didn't find one that may be passed on either.
- Which paths of the outline are kind 0 and which kind 1 (`kCS` and `kCK` in Adobe's header file `PathTypes.h`) isn't explained in the guide.

## Sources

- Date: [the file formats wiki](http://fileformats.archiveteam.org/wiki/InDesign_INX)
- [Working with INX file format](https://web.archive.org/web/20060821042511/http://partners.adobe.com/public/developer/en/indesign/sdk/working_with_inx_file_format.pdf)
- [InCopy](http://fileformats.archiveteam.org/wiki/InCopy)
- [PRONOM: fmt/1641](https://www.nationalarchives.gov.uk/PRONOM/fmt/1641)
- [TrID's definition of `.incd`](https://mark0.net/soft-trid-deflist-i.html)
