---
id: automate-flow
name: "Automate flow (FLO)"
also_known_as: ["Automate flowchart"]
kinds: ["vector"]
extensions: ["flo"]
mime_types: []
platforms: ["Android"]
developers: ["LlamaLab"]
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
needs: ["date", "samples"]
---

# Automate flow (FLO)

A flowchart that runs. Automate is an Android app in which tasks are built from blocks joined by lines.

## How to recognise it

Starts with `4C 41 46 6C` (`LAFl`), then a 16-bit version number, high byte first.

## Versions and variants

- Version 115 belongs to Automate 1.54. Files of older versions can still be read.
- Before version 35, texts have a 16-bit length in front; later the length is one or more bytes.

## What opens it

| Program | What it does |
|---|---|
| Automate (Android, closed) | the original program |
| [automate-flo-yaml](https://github.com/AlexisLeveque/automate-flo-yaml/tree/f23372dd2b16c9ff6a292c3891aa6b5a0de4e754) (open) | turns the file into YAML text and back without a change; also runs as a web page |

## Documentation

- [FORMAT.md](https://github.com/AlexisLeveque/automate-flo-yaml/blob/f23372dd2b16c9ff6a292c3891aa6b5a0de4e754/FORMAT.md): unofficial description with the layout of each block

## Samples

None recorded yet.

## Original software

- [Automate](https://llamalab.com/automate/), LlamaLab, for Android

It was not opened for this page.

## Related formats

- [RFFlow diagram](../r/rfflow-diagram.md): shares the ending and nothing else

## Technical specification

Numbers have the high byte first. After the version come the next free block number, the number of blocks and then the blocks themselves, stored as objects that can point to each other. The details are in the description above.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [FORMAT.md](https://github.com/AlexisLeveque/automate-flo-yaml/blob/f23372dd2b16c9ff6a292c3891aa6b5a0de4e754/FORMAT.md)
