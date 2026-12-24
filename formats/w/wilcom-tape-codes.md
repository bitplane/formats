---
id: wilcom-tape-codes
name: "Wilcom tape codes (T03, T04, T05, T10, T15)"
also_known_as: ["T03", "T04", "T05", "T10", "T15"]
kinds: ["vector"]
extensions: ["t03", "t04", "t05", "t10", "t15"]
mime_types: []
platforms: []
developers: ["Wilcom"]
first_released: ""
date_basis: "no source"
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

# Wilcom tape codes (T03, T04, T05, T10, T15)

Stitch files that Wilcom's software made for punching paper tapes. Each ending stands for another maker's machine and holds that maker's own stitch code. Two of the family have pages of their own: [T01](../w/wilcom-t01-embroidery.md) for Tajima and [T09](../w/wilcom-t09-embroidery.md) for Pfaff.

## How to recognise it

Only the endings are known.

## Versions and variants

| Ending | Machine | Code, as Wilcom or Embird has it |
|---|---|---|
| `.t03` | Barudan | "Wilcom DSB format"; see [Barudan DSB](../b/barudan-dsb-embroidery.md) |
| `.t04` | Zangs | "Fortron stitch data" by Embird; see [Fortron FXY](../f/fortron-fxy-embroidery.md) |
| `.t05` | ZSK | "Wilcom DSZ format", and "Fortron stitch data" by Embird; see [ZSK DSZ](../d/dsz-embroidery.md) |
| `.t10` | Plauen | not said |
| `.t15` | Saurer | not said |

## What opens it

| Program | What it does |
|---|---|
| [Wilcom EmbroideryStudio](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-5.htm) | reads and writes all five, as "legacy formats" |
| [Embird](https://www.embird.net/sw/embird/formats.htm) | lists `.t03`, `.t04` and `.t05` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wilcom EmbroideryStudio: Wilcom file formats](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-5.htm): what they are for

Two searches found no layout and no open reader.

## Samples

None recorded yet.

## Original software

- Wilcom's embroidery design software

## Related formats

- [Saurer SHC](../s/saurer-shc-embroidery.md): another file for Saurer's machines

## Technical specification

Not known. T01 is the stitch code of Tajima's DST without a header. If the others are made the same way, T03 is a DSB and T05 a DSZ without a header, but no source says so.

## Open questions and notes

- The Plauen and Saurer machines are large Schiffli machines, which don't use the codes of the others.

## Sources

- Date: not found
- [Wilcom EmbroideryStudio: Wilcom file formats](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-5.htm)
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm)
