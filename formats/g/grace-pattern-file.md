---
id: grace-pattern-file
name: "Grace Pattern File (GPF)"
also_known_as: ["GPF"]
kinds: ["vector"]
extensions: ["gpf"]
mime_types: []
platforms: ["Windows"]
developers: ["The Grace Company"]
first_released: "<=2020"
date_basis: "sourced limit: the date of the oldest description"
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

# Grace Pattern File (GPF)

The quilting patterns of QuiltMotion and QCT 5, the programs that The Grace Company's quilting machines run on. The program turns every pattern it takes in from another format into a `.gpf`.

## How to recognise it

Only the ending is known. A pattern the program converted has the old ending in its name: `Name_fqli.gpf` was made from a `.qli`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [QuiltMotion / QCT 5](https://graceframe.com/uploads/assets/8d749403eb015d6d6d4e3d75fbb77bd9.pdf) | reads and writes. Its Import can't take a `.gpf`: the file has to be copied into the folder of patterns |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No description of the layout was found. Two guides from Grace, from 2020, say how the files are used:

- [Importing patterns into QCT 5](https://graceframe.com/uploads/assets/8d749403eb015d6d6d4e3d75fbb77bd9.pdf)
- [QuiltMotion quick start guide and others](https://graceframe.com/uploads/assets/eb526bb299b968e055c0f0bbef1ae381.pdf)
- [Guide of June 2020](https://graceframe.com/uploads/assets/e8a8846c986dd2e28d14536b90b61344.pdf): the formats that the program takes in
- [Help pages for QCT](https://graceframe.com/en/support/qct-help)

## Samples

No free file was found that is sure to be a GPF. Urban Elementz says of its free patterns, such as [Pansies](https://www.urbanelementz.com/pansies-free.html), that most of its designs also have a GPF. The files themselves were not checked: the site refuses automated readers.

## Original software

The Grace Company has a [demo of QCT 5](https://graceframe.com/downloads/qct-5-demo_5-05-1.exe) (61.7 MB, April 2022) on its site, without an account. What the demo can't do isn't said. The full program needs a [registration key](https://graceframe.com/uploads/assets/6532f3cadc78f69ec4d4d8b956210198.pdf) that comes by e-mail. The newer [QCT 6](https://graceframe.com/en/automation/qct) needs a tablet with full Windows and is activated with keys.

The demo was not opened for this page.

## Related formats

Grace's guide says the program can take in [CMD and CQP](../c/compuquilter-cqp.md), CSV, DXF, [HQF](../p/pro-stitcher-hqf.md), QDATA, [QLI](../s/statler-qli.md), [SSD](../s/side-saddle-ssd.md), TAP, TXT and XY.

- [QDATA quilting file](../q/qdata-quilting-file.md)
- [XY quilting path](../x/xy-quilting-path.md)

## Technical specification

No description of the layout was found.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://graceframe.com/uploads/assets/e8a8846c986dd2e28d14536b90b61344.pdf> (guide by Grace, made on 4 June 2020)
- [The Grace Company: importing patterns into QCT 5](https://graceframe.com/uploads/assets/8d749403eb015d6d6d4e3d75fbb77bd9.pdf) (copyright 2020)
- [The Grace Company: QuiltMotion guides](https://graceframe.com/uploads/assets/eb526bb299b968e055c0f0bbef1ae381.pdf)
- [The Grace Company: guide of June 2020](https://graceframe.com/uploads/assets/e8a8846c986dd2e28d14536b90b61344.pdf), [registration keys](https://graceframe.com/uploads/assets/6532f3cadc78f69ec4d4d8b956210198.pdf) and [QCT 6](https://graceframe.com/en/automation/qct)
