---
id: quarkxpress-color-library
name: "QuarkXPress Color Library"
also_known_as: ["QCL"]
kinds: ["vector"]
extensions: ["qcl"]
mime_types: []
platforms: ["Classic Mac OS", "macOS", "Windows"]
developers: ["Quark"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "date", "second reader", "documentation"]
---

# QuarkXPress Color Library

A printed colour book for the page layout program QuarkXPress. It is a table in XML that follows CGATS.17, a standard for passing on colour measurements.

## How to recognise it

An XML file whose outer element is `cgats17`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [SwatchBooker](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/quark_qcl.py) (Python) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [quark_qcl.py](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/quark_qcl.py) of SwatchBooker
- The standard CGATS.17 is sold and was not opened for this page.

## Samples

None recorded yet.

## Original software

QuarkXPress.

## Related formats

- [ASCII and Binary Color Format](../a/ascii-binary-color-format.md) and [Adobe Color Book](../a/adobe-color-book.md), colour books of other programs
- [QuarkXPress document](../q/quarkxpress.md)

## Technical specification

### Head

| Element | Meaning |
|---|---|
| `file_descriptor` | title |
| `originator` | maker of the book |
| `default_color_space` | the kind of values to prefer |
| `color_usage_recommendation` | SwatchBooker takes 4 and 5 as spot colours |
| `name_field_info` | how a name is built; `format_id` counts from 1, `long_form` has `%n` where the name goes |
| `ui_spec` | name of a second XML file about how to show the book |
| `field_info` | a column of the table: `name` and `pos`, counting from 1 |

### Colours

Each colour is an element `tr` with one element inside for every column.

| Column | Meaning |
|---|---|
| `SAMPLE_ID` | name |
| `NAME_FORMAT_ID` | which `name_field_info` to use |
| `LAB_L`, `LAB_A`, `LAB_B` | Lab |
| `RGB_R`, `RGB_G`, `RGB_B` | 0 to 255 |
| `CMYK_C`, `CMYK_M`, `CMYK_Y`, `CMYK_K` | percent |
| `PC6_1` to `PC6_6` | six inks in percent |

### Second file

It lies in the same folder and has `rows_per_page` and any number of `column_break`, each with the number of a colour, counting from 0, before which a new column begins.

## Open questions and notes

- No second reader was found by repository name.

## Sources

- Date: no source
- [quark_qcl.py](https://github.com/olivierberten/SwatchBooker/blob/c5c8b021c8f9420c26c11372c95a4a6f440dcc97/src/swatchbook/codecs/quark_qcl.py)
