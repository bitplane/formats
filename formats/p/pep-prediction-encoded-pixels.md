---
id: pep-prediction-encoded-pixels
name: "PEP (Prediction-Encoded Pixels)"
also_known_as: []
kinds: ["raster"]
extensions: ["pep"]
mime_types: []
platforms: []
developers: ["ENDESGA"]
first_released: "2025"
date_basis: "sourced"
registry_ids:
  just_solve: "PEP (Prediction-Encoded Pixels)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["versions", "samples"]
---

# PEP (Prediction-Encoded Pixels)

An experimental format for pixel art with few colours, made by ENDESGA. It aims for the smallest possible file and is slower than PNG or GIF.

## How to recognise it

As of v0.3 of the reference software, the file format doesn't appear to have any signatures, or any easy way to identify a file from its contents.

## Versions and variants

The project calls itself experimental. Its header file is at version 0.6.0 (2026); the ArchiveTeam wiki looked at 0.3. What changed in the file between them was not worked out.

## What opens it

| Program | What it does |
|---|---|
| ENDESGA/PEP | reads and writes; a single C header file; up to 256 colours; the owner's own code |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [GitHub project](https://github.com/ENDESGA/PEP)

## Documentation

- [`pep.h`](https://github.com/ENDESGA/PEP/blob/main/pep.h), the reference code

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

The picture is stored as a list of colours and an index for each pixel, with several pixels packed together when there are few colours. The indexes are compressed by guessing each one from those around it (prediction by partial matching) and arithmetic coding. Colours can be stored with 1, 2, 4 or 8 bits per channel.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PEP_(Prediction-Encoded_Pixels)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PEP_(Prediction-Encoded_Pixels)), CC0
- <https://github.com/ENDESGA/PEP>
- <https://raw.githubusercontent.com/ENDESGA/PEP/main/pep.h>
