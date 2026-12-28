---
id: expressit-exp
name: "exPressit SE design (EXP)"
also_known_as: ["EXP", "Memorex exPressit label"]
kinds: ["document, catalogue or container"]
extensions: ["exp"]
mime_types: []
platforms: ["Windows"]
developers: ["RMT"]
first_released: "<=2003"
date_basis: "sourced limit: the sample designs on the disc of exPressit SE 2.1, whose help says 1996-2003"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification"]
---

# exPressit SE design (EXP)

Designs for CD labels and jewel case inserts, made with exPressit SE, which Memorex sold. The older programs of the same maker save [other files](expressit-xpr.md).

## How to recognise it

A ZIP file, so it starts with `PK` and the bytes 03 04. The names of the files inside are a number and `.bin`, such as `450290.bin`, and each of them starts with the bytes AC ED 00 05, the mark of saved Java objects. Seen in two samples.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| exPressit SE 2.1 (RMT, Memorex; Windows) | makes, prints and saves the designs |
| Any program for ZIP files | shows the parts, but not the design |

## Documentation

- [Help of exPressit SE 2.1](https://archive.org/download/memorex-expressit-se-2.1/Memorex%20Expressit%20SE%202.1.iso/PDF%20Help%2FEnglish.pdf), English, on the disc. It doesn't describe the file.
- [Java Object Serialization Specification](https://docs.oracle.com/javase/8/docs/platform/serialization/spec/protocol.html): how Java saves objects, for the parts inside

## Samples

Six designs in the folder `Sample designs` of [the disc of version 2.1](https://archive.org/details/memorex-expressit-se-2.1). The two smallest, which were looked at:

- [Jewel Case Inserts trad Letter.exp](https://archive.org/download/memorex-expressit-se-2.1/Memorex%20Expressit%20SE%202.1.iso/Sample%20designs%2FJewel%20Case%20Inserts%20trad%20Letter.exp), 117,738 bytes
- [Jewel Case Inserts trad A4.exp](https://archive.org/download/memorex-expressit-se-2.1/Memorex%20Expressit%20SE%202.1.iso/Sample%20designs%2FJewel%20Case%20Inserts%20trad%20A4.exp), 188,186 bytes

## Original software

- [Memorex exPressit SE 2.1](https://archive.org/details/memorex-expressit-se-2.1), 2003, Windows: the disc with the program, help and samples

## Related formats

- [exPressIT and CD LabelMaker design](expressit-xpr.md), from the older programs

## Technical specification

Each part is one saved Java object. In the samples some are arrays of bytes that hold a PNG picture, others are objects of the program, such as `expressit.TextObject`. The meaning of their fields was not looked at.

## Open questions and notes

None recorded yet.

## Sources

- [Help of exPressit SE 2.1](https://archive.org/download/memorex-expressit-se-2.1/Memorex%20Expressit%20SE%202.1.iso/PDF%20Help%2FEnglish.pdf)
- [Java Object Serialization Specification](https://docs.oracle.com/javase/8/docs/platform/serialization/spec/protocol.html)
