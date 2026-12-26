---
id: lispix-ripple
name: "Lispix Ripple"
also_known_as: ["Ripple", "RPL/RAW"]
kinds: ["scientific or geospatial"]
extensions: ["rpl", "raw"]
mime_types: []
platforms: ["Windows"]
developers: ["National Institute of Standards and Technology"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "documentation"]
---

# Lispix Ripple

Exchange format for spectrum images and stacks of pictures from electron microscopes. A short text file with the ending `.rpl` says how large the data is and how the numbers are stored; a second file with the ending `.raw` holds only the numbers. It comes from Lispix, an image program written at NIST, and is also written by the software of some makers of X-ray detectors.

## How to recognise it

- The `.rpl` file is text. Its first line is `key`, a tab and `value`.
- Files from Oxford's INCA start with a line that contains an opening bracket, and the lines after it have the form `(MLX::key : value)`.
- The `.raw` file has no mark of its own.

## Versions and variants

- **Lispix form**, described below.
- **INCA form**, with the same keys in brackets.
- **Bruker form**, which spells one key `data-Length`.
- **HyperSpy** adds keys of its own for scale, origin and unit of each axis, the beam energy, detector angles, title, date and time.

## What opens it

| Program | What it does |
|---|---|
| [RosettaSciIO](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/rsciio/ripple/_api.py) (Python library, used by HyperSpy) | Reads and writes all forms named above. |
| [EPQ](https://github.com/usnistgov/EPQ/blob/249dd3f805545bae1e1b2254fd7fd1cd4dc3d8f2/src/gov/nist/microanalysis/EPQTools/RippleFile.java) (Java library of NIST) | Reads and writes the vector form. |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ripple/_api.py](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/rsciio/ripple/_api.py) lists the keys and the values allowed.
- [RippleFile.java](https://github.com/usnistgov/EPQ/blob/249dd3f805545bae1e1b2254fd7fd1cd4dc3d8f2/src/gov/nist/microanalysis/EPQTools/RippleFile.java) comes from the same institute as Lispix.
- [Page of Lispix at NIST](https://www.nist.gov/services-resources/software/lispix). The manual is part of the program and was not opened for this page.

## Samples

None recorded yet.

## Original software

[Lispix](https://www.nist.gov/services-resources/software/lispix), public domain, for Windows.

## Related formats

[JEOL Analysis Station files](../j/jeol-analysis-station.md) and [Bruker composite file](../b/bruker-bcf.md) hold the same kind of data in the makers' own forms.

## Technical specification

**The `.rpl` file.** Each line is a key, a tab and a value. Text after `;` is a comment.

| Key | Values |
|---|---|
| `width` | Number of columns |
| `height` | Number of rows |
| `depth` | Number of pictures, or number of channels of a spectrum |
| `offset` | Number of bytes to skip at the start of the `.raw` file |
| `data-length` | Bytes per number: 1, 2, 4 or 8 |
| `data-type` | `signed`, `unsigned` or `float` |
| `byte-order` | `little-endian`, `big-endian`, or `dont-care` for single bytes |
| `record-by` | `image`, `vector` or `dont-care` |
| `ev-per-chan` | Optional. Width of a channel in electronvolts |
| `detector-peak-width-ev` | Optional. Resolution of the detector |

**The `.raw` file.** It has the same name as the `.rpl` file apart from the ending. The numbers follow each other without gaps:

- `record-by image`: whole pictures one after the other, each row by row.
- `record-by vector`: for each pixel all its channels, then the next pixel of the row.
- `record-by dont-care`: a single picture, with `depth` 1.

The place of a number in the vector form is ((row × width + column) × depth + channel) × bytes per number + offset, all counted from 0.

## Open questions and notes

- NIST's library is freer than RosettaSciIO about spaces instead of tabs and about capitals, but it refuses `record-by image` and 8-byte whole numbers.
- For single-byte data NIST's library writes `+dont-care` as byte order. Neither its own reader nor RosettaSciIO accepts that spelling, so such a file may need to be corrected by hand.
- Many other programs write bare data with the ending `.raw`. Without the `.rpl` file the size can't be known.
- Still to find: the text in the Lispix manual that defines it

## Sources

- Date: no source
- [ripple/_api.py](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/rsciio/ripple/_api.py)
- [RippleFile.java](https://github.com/usnistgov/EPQ/blob/249dd3f805545bae1e1b2254fd7fd1cd4dc3d8f2/src/gov/nist/microanalysis/EPQTools/RippleFile.java)
- [Page of Lispix at NIST](https://www.nist.gov/services-resources/software/lispix)
