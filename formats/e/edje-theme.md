---
id: edje-theme
name: "Edje theme"
also_known_as: ["EDJ"]
kinds: ["document, catalogue or container", "raster", "vector"]
extensions: ["edj"]
mime_types: []
platforms: ["Linux", "Unix", "Windows", "macOS"]
developers: ["Enlightenment project"]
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
needs: ["a sample", "the year of the first version"]
---

# Edje theme

An Edje file describes how a program made with the Enlightenment libraries looks: its pictures, fonts, sounds, colours and how the parts move. Such files are made from a text description (`.edc`) with the program `edje_cc`.

## How to recognise it

The file is an [Eet archive](../e/eet-archive.md) and starts with `1E E7 0F 42`. It has an entry with the name `edje/file`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Edje](https://github.com/Enlightenment/efl/blob/7e1359b1aad956d247c29ffa25e7276cb2a51082/src/lib/edje) (C), part of the EFL | shows the file |
| [edje_cc and edje_decc](https://github.com/Enlightenment/efl/blob/7e1359b1aad956d247c29ffa25e7276cb2a51082/src/bin/edje) (C), part of the EFL | make a file from text and turn it back |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Source of the writer](https://github.com/Enlightenment/efl/blob/7e1359b1aad956d247c29ffa25e7276cb2a51082/src/bin/edje/edje_cc_out.c)
- [Structures in the file](https://github.com/Enlightenment/efl/blob/7e1359b1aad956d247c29ffa25e7276cb2a51082/src/lib/edje/edje_private.h)
- [Names of the fields](https://github.com/Enlightenment/efl/blob/7e1359b1aad956d247c29ffa25e7276cb2a51082/src/lib/edje/edje_data.c)
- [README of the EFL](https://github.com/Enlightenment/efl/blob/7e1359b1aad956d247c29ffa25e7276cb2a51082/README.md)

## Samples

None recorded yet.

## Original software

The [Enlightenment Foundation Libraries](https://github.com/Enlightenment/efl) with `edje_cc`.

## Related formats

- [Eet archive](../e/eet-archive.md), the form of the file
- [TGV (EFL texture)](../e/efl-tgv.md), one of the kinds of picture inside
- [Scalable Vector Graphics](../s/scalable-vector-graphics.md), one of the kinds of vector drawing inside

## Technical specification

The entries of the archive have fixed names. `N` is a number.

| Entry | Contents |
|---|---|
| `edje/file` | general data and lists of all the rest |
| `edje/collections/N` | one group: a window, a button or another thing that is shown |
| `edje/images/N` | a picture |
| `edje/vectors/N` | a vector drawing |
| `edje/fonts/NAME` | a font file |
| `edje/sounds/N` | a sound |
| `edje/vibrations/N` | a pattern of vibration |
| `edje/mo/N/LANGUAGE/LC_MESSAGES` | translated texts |
| `edje/scripts/embryo/compiled/N` | script, ready to run |
| `edje/scripts/embryo/source/N` | the text of that script |
| `edje/scripts/lua/N` | script in Lua |
| `edje/license`, `edje/authors` | texts |

The groups and `edje/file` are typed data, as described for the [Eet archive](../e/eet-archive.md).

**`edje/file`** has a field for each kind of thing. Among them are `compiler`, `version`, `minor`, `base_scale`, `image_dir`, `vector_dir`, `sound_dir`, `styles`, `color_classes`, `text_classes`, `size_classes`, `fonts`, `data` and `collection`. The last one gives the number of the entry for the name of each group.

**`image_dir`** has a list of pictures with the name of the source file, how it was stored, a value for that (the quality, for instance) and the number N. It also has a list of sets. A set is one picture in several sizes: for each there is a number N, the size, the smallest and largest size at which it is to be used, and a border on the four sides that isn't stretched.

**Pictures** are stored by `edje_cc` in one of five ways, chosen in the description:

| Way | Entry |
|---|---|
| `RAW` | without loss, not packed |
| `COMP` | without loss, packed |
| `LOSSY` | JPEG, with a second JPEG for the opacity |
| `LOSSY_ETC1` | [TGV (EFL texture)](../e/efl-tgv.md) with ETC1 |
| `LOSSY_ETC2` | [TGV (EFL texture)](../e/efl-tgv.md) with ETC2 |

A picture that is already a TGV file is put in as it is.

## Open questions and notes

- The fields of the groups, which hold the layout itself, are not described here.
- With the settings of `edje_cc`, one way can be turned into another. A picture asked for as JPEG can be stored without loss, for example.

## Sources

- Date: no source
- [Source of the writer](https://github.com/Enlightenment/efl/blob/7e1359b1aad956d247c29ffa25e7276cb2a51082/src/bin/edje/edje_cc_out.c)
- [Structures in the file](https://github.com/Enlightenment/efl/blob/7e1359b1aad956d247c29ffa25e7276cb2a51082/src/lib/edje/edje_private.h)
- [Names of the fields](https://github.com/Enlightenment/efl/blob/7e1359b1aad956d247c29ffa25e7276cb2a51082/src/lib/edje/edje_data.c)
- [README of the EFL](https://github.com/Enlightenment/efl/blob/7e1359b1aad956d247c29ffa25e7276cb2a51082/README.md)
