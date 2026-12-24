---
id: grace-pattern-file
name: "Grace Pattern File (GPF)"
also_known_as: ["GPF"]
kinds: ["vector"]
extensions: ["gpf"]
mime_types: []
platforms: []
developers: ["The Grace Company"]
first_released: ""
date_basis: "no source; Grace's guide of August 2020 is a limit"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "samples", "original software", "reverse engineering"]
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

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

Grace's guide says the program can take in [CMD and CQP](../c/compuquilter-cqp.md), CSV, DXF, [HQF](../p/pro-stitcher-hqf.md), QDATA, [QLI](../s/statler-qli.md), [SSD](../s/side-saddle-ssd.md), TAP, TXT and XY.

- [QDATA quilting file](../q/qdata-quilting-file.md)
- [XY quilting path](../x/xy-quilting-path.md)

## Technical specification

No description of the layout was found.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [The Grace Company: importing patterns into QCT 5](https://graceframe.com/uploads/assets/8d749403eb015d6d6d4e3d75fbb77bd9.pdf) (copyright 2020)
- [The Grace Company: QuiltMotion guides](https://graceframe.com/uploads/assets/eb526bb299b968e055c0f0bbef1ae381.pdf)
