---
id: techland-3da
name: "Techland 3D model (3DA)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["3da"]
mime_types: []
platforms: ["Windows"]
developers: ["Techland"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "samples", "specification", "documentation", "software that opens it"]
---

# Techland 3D model (3DA)

Models in games by the Polish studio Techland.

## How to recognise it

Starts with `3DA_`. Two bytes that differ from game to game follow, then two zero bytes ([TrID list](https://mark0.net/soft-trid-deflist--.html)).

## Versions and variants

| Bytes 4 and 5 | Game | Files behind the definition |
|---|---|---|
| `01 01` | Pet Racer | 261 |
| `04 02` | Chrome | 2 |
| `07 02` | Xpand Rally | 52 |
| `08 02` | 4x4 Hummer | 2 |
| `09 02` | UAZ 4X4 Racing | 2 |
| `0A 02` | Xpand Rally Xtreme | 1770 |

That these bytes are a version is our reading: they grow from game to game.

## What opens it

No program was found that opens it.

## Documentation

No description was found.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Not described. The files of both Xpand Rally games hold the text `.mat`, and those of Pet Racer `.png`: names of materials and pictures, it seems.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
