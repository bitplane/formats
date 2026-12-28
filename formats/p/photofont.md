---
id: photofont
name: "Photofont"
also_known_as: ["PhF"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["phf"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["FontLab"]
first_released: "2003"
date_basis: "sourced limit: the date of the draft of version 1.0"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples"]
---

# Photofont

A font whose letters are coloured pictures, meant for web pages and for picture programs. It is a text file in XML with PNG pictures inside. FontLab, a maker of font programs, offered plug-ins that showed such fonts in a browser and in Photoshop.

## How to recognise it

An XML file with the element `PhF`

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| BitFonter | font editor by the maker |
| Photofont Start | plug-in for Photoshop by the maker |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Photofont format specification, version 1.0, June 2003](https://web.archive.org/web/2008id_/http://www.photofont.com/photofont/devel/) (archived copy; the address now belongs to another site)
- Manuals of the programs: [Photofont Start](https://archive.org/details/manualzilla-id-6914780) and [BitFonter 3 for Windows](https://archive.org/details/manualzilla-id-6918316). They were not read for this page

## Samples

None recorded yet.

## Original software

None found. The maker's site for the format is gone.

## Related formats

None known.

## Technical specification

From the maker's draft. The element `PhF` has the attribute `version="1.0"` and four parts:

- **`header`:** `family`, `full_name`, `style`, `version`, `copyright`, `codepage`, and in font units `ascender`, `descender`, `base_to_base` and `upm`. `family` and `upm` are required. `upm` is the size of the font in its own units. Each element names its kind of data in the attribute `type`, such as `string` or `int`.
- **`globals`:** `unicode_mapping`, with a line `<map id="A" unc="65" />` for each letter, and `kerning`, with lines such as `<pair left="A" right="V" x="-14" />`.
- **`glyphs`:** a `glyph` for each letter with one or more elements `image`. Its `shape` names the picture, either in this file with `embedded` or in another one with `bitmap_placement`.
- **`data`:** the pictures. Each `image` has two lines like those of an e-mail (`Content-Type: image/png` and `Content-transfer-encoding: base64`) and then the PNG file in Base64. This part may be missing if all the pictures are in other files.

Elements of `shape`:

| Element | Meaning |
|---|---|
| `ppm` | size in pixels for which the picture was made |
| `bbox` | `x`, `y`, `width` and `height` of the used part, counted from the base point |
| `base` | place of the base point in the picture |
| `delta` | step to the next letter |

## Open questions and notes

None recorded yet.

## Sources

- [Luc Devroye: PhotoFont](https://luc.devroye.org/fonts-39274.html): what it was used for
- [Photofont format specification, version 1.0, June 2003](https://web.archive.org/web/2008id_/http://www.photofont.com/photofont/devel/)
