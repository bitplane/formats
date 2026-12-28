---
id: abc-flowcharter-chart
name: "ABC FlowCharter chart"
also_known_as: ["Micrografx FlowCharter", "iGrafx FlowCharter"]
kinds: ["vector"]
extensions: ["af3", "abc", "af2", "aft", "afp", "afw"]
mime_types: []
platforms: ["Windows"]
developers: ["Roykore", "Micrografx", "iGrafx"]
first_released: "<=1990"
date_basis: "sourced limit: the year of the oldest copy of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["abcFlowCharterChart"]
opened_by: "original software"
status: researched
needs: ["date", "specification", "reverse engineering"]
---

# ABC FlowCharter chart

Flowcharts from ABC FlowCharter, a Windows diagram program. Roykore sold version 1, Micrografx the later ones, and it then became iGrafx FlowCharter.

## How to recognise it

From TrID's definitions:

| Extension | What it is | Begins with |
|---|---|---|
| `af3` | chart | `00 18 00 4A 46 4F 00` |
| `af3` | protected chart | `00 18 00 4A 46 4F 00 73 63 70 70` |
| `aft` | template | `00 18 00 4A 46 4F 00` |
| `afp` | shapes palette | `00 18 00 4A 46 4F` |
| `afw` | workspace | `00 18 00 4A 46 4F 00 00 1B DE 2D` |
| `abc` | document | `00 38 00 4A 46 4F` |

`4A 46 4F` is `JFO` in ASCII.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1 | by 1991 | Extension `.abc` | [iGrafx](https://doc.igrafx.com/docs/desktop-client/desktop-client-igrafx-cannot-open-an-abc-file), [Wikipedia](https://en.wikipedia.org/wiki/ABC_FlowCharter) |
| 2 | not found | Extension `.af2` | [iGrafx](https://doc.igrafx.com/docs/desktop-client/desktop-client-igrafx-cannot-open-an-abc-file) |
| 3 and 4 | 4.0 in 1995 | Extension `.af3` for both. Version 4 can still read version 1 files | as above |
| 5 |  | Never released | as above |
| 6 | not found | `.abc` used again for a new format; version 1 files can no longer be read | as above |
| 7 | not found | Extension `.flo` | as above |
| 8 on | not found | Extension `.igx`, as iGrafx | as above |

## What opens it

| Program | What it does |
|---|---|
| iGrafx FlowCharter (closed, current) | reads `.af3`, says iGrafx's help, but not version 1 `.abc` |
| ABC FlowCharter 4 (closed) | reads and writes `.af3`, and reads version 1 `.abc` |

No open reader was found.

## Documentation

- [File formats of iGrafx today](https://doc.igrafx.com/docs/desktop-client/desktop-client-what-file-formats-can-igrafx-open-or-read-from-create-or-publish-to): it opens `.flo`, `.abc`, `.af3` and `.af2` as "FlowCharter File"

## Samples

- [CD of ABC FlowCharter 4](https://archive.org/details/abc-flowcharter-4): 33 `.af3` files in `ABC/SAMPLES`, such as [BICYCLE.AF3](https://archive.org/download/abc-flowcharter-4/ABC_Flowcharter_4.iso/ABC%2FSAMPLES%2FBICYCLE.AF3), and palettes in `ABC/NETWORK`, such as [AUDIT.AFP](https://archive.org/download/abc-flowcharter-4/ABC_Flowcharter_4.iso/ABC%2FNETWORK%2FAUDIT.AFP)

## Original software

- [ABC FlowCharter 1.03](https://archive.org/details/roykore-abc-flowcharter-1.03) (1990) by Roykore, for Windows 2
- [ABC FlowCharter 2.0, 3.0 and 4.0](https://archive.org/details/micrografx-abc-flow-charter), disks
- [ABC FlowCharter 4](https://archive.org/details/abc-flowcharter-4) (1995), a CD for 16-bit Windows

## Related formats

- [iGrafx document](../i/igrafx-document.md): the files of the same program from version 8 on, under its later name
- [ABC SnapGraphics graph](../a/abc-snapgraphics-graph.md): from the same maker, with a different header

## Technical specification

Not written yet.

## Open questions and notes

- The iGrafx page is the only source found for the list of versions and extensions.
- Wikipedia gives 25 August 1989 as the release, but that is the day the trademark was filed.

## Sources

- Date: no source
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (ABC FlowCharter chart)
- <https://doc.igrafx.com/docs/desktop-client/desktop-client-igrafx-cannot-open-an-abc-file>
- [Wikipedia: ABC FlowCharter](https://en.wikipedia.org/wiki/ABC_FlowCharter)
- [TrID definitions](https://mark0.net/soft-trid-e.html)
- [ABC FlowCharter 1.03](https://archive.org/details/roykore-abc-flowcharter-1.03) by Roykore, the description
- File list of the CD of [ABC FlowCharter 4](https://archive.org/details/abc-flowcharter-4)
