---
id: directory-opus-icon-set
name: "Directory Opus icon set"
also_known_as: []
kinds: ["icon or cursor", "document, catalogue or container"]
extensions: ["dis"]
mime_types: []
platforms: ["Windows"]
developers: ["GP Software"]
first_released: "<=2007"
date_basis: "sourced limit: a post on the rules for icon sets of 6 June 2007"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date"]
---

# Directory Opus icon set

A set of button pictures for Directory Opus, a file manager for Windows. It can replace the program's own pictures or add new ones.

## How to recognise it

A ZIP file with the ending `.dis`. Inside are an XML file whose outer element is `iconset` and one or more pictures.

## Versions and variants

Sets with SVG pictures work from Directory Opus 13.23.5 (2026) on.

## What opens it

| Program | What it does |
|---|---|
| Directory Opus | Uses the set |
| Any ZIP program | Takes out the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Icon Sets](https://www.gpsoft.com.au/help/opus12/Documents/Icon%20Sets/Icon_Sets.htm) in the manual of Directory Opus 12, with pages on the [definition file](https://www.gpsoft.com.au/help/opus12/Documents/Icon%20Sets/Icon_Set_XML_Definition_File.htm), [sizes](https://www.gpsoft.com.au/help/opus12/Documents/Icon%20Sets/Icon_Sizes.htm), [pictures](https://www.gpsoft.com.au/help/opus12/documents/Icon%20Sets/Icon_Images.htm) and [screens of high resolution](https://www.gpsoft.com.au/help/opus12/Documents/Icon%20Sets/DPI_aware_Icon_Sets.htm)

## Samples

- [Icon sets in the maker's forum](https://resource.dopus.com/c/icons/22), for example [Fluent Style Icon Set](https://resource.dopus.com/t/fluent-style-icon-set/46558) with `FLUENT.dis` and `feather.dis`
- [Example SVG Icon Set](https://resource.dopus.com/t/example-svg-icon-set/59582), from the makers

None of them was opened for this page.

## Original software

- [Directory Opus](https://archive.org/details/tucows_209294_Directory_Opus) (the entry at Tucows is of October 2004). It was not opened for this page

## Related formats

None known.

## Technical specification

| Element or attribute | Meaning |
|---|---|
| `iconset name=` | Inner name. Two sets with the same inner name are treated as one |
| `display_name`, `copyright`, `artist` | Texts for the user |
| `set size=` | `small` or `large`: the group to which the icons belong |
| `set width= height=` | Size of one icon in pixels. A group may have icons of several sizes |
| `set filename=` | The picture that holds the icons, in any format that the program reads. PNG, GIF, JPEG and BMP are the usual ones |
| `set transparent="yes"` | Pixels of colour 255, 0, 255 become transparent. For pictures without transparency of their own |
| `icon name= row= col=` | Name of an icon and its place in the picture. Rows and columns count from 1 |
| `dpi base=` | Holds other pictures for larger screens; the scale of the main picture in percent |
| `scale factor= filename=` | One of these pictures and its scale. `min`, `max`, `no_scale_min` and `no_scale_max` limit its use; `width` and `height` give the size of its icons |

The names of the program's own icons, such as `copy` or `delete`, are fixed. An icon with such a name replaces the program's own.

A file name that begins with `:INTERNAL:` means a picture inside the program.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Directory Opus Icon Set Specifications](https://resource.dopus.com/t/directory-opus-icon-set-specifications/3983)
- [Icon Names](https://www.gpsoft.com.au/help/opus12/Documents/Icon%20Sets/Icon_Names.htm)
- [Icon Sets](https://www.gpsoft.com.au/help/opus12/Documents/Icon%20Sets/Icon_Sets.htm)
- [definition file](https://www.gpsoft.com.au/help/opus12/Documents/Icon%20Sets/Icon_Set_XML_Definition_File.htm)
- [sizes](https://www.gpsoft.com.au/help/opus12/Documents/Icon%20Sets/Icon_Sizes.htm)
- [pictures](https://www.gpsoft.com.au/help/opus12/documents/Icon%20Sets/Icon_Images.htm)
- [screens of high resolution](https://www.gpsoft.com.au/help/opus12/Documents/Icon%20Sets/DPI_aware_Icon_Sets.htm)
