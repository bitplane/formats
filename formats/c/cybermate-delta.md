---
id: cybermate-delta
name: "Cybermate delta animation (DLT)"
also_known_as: []
kinds: ["animation"]
extensions: ["dlt"]
mime_types: []
platforms: ["Atari ST"]
developers: []
first_released: "<=1987"
date_basis: "sourced limit: the maker's description is dated April 1987"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "no known tool"
status: researched
needs: ["developer", "samples", "original software"]
---

# Cybermate delta animation (DLT)

Films of the Cybermate system for the Atari ST, a companion of the 3D program CAD-3D 2.0. The first frame is a [DEGAS image](../d/degas-image.md) in a file of its own. The DLT file has only the changes from each frame to the next.

## How to recognise it

There is no mark. The first number is the number of changes in the first step, and the file ends with a 0.

## Versions and variants

None recorded.

## What opens it

None known.

## Documentation

- [The maker's description](https://temlib.org/AtariForumWiki/index.php?title=Cybermate_Delta_Animation_file_format&action=raw), on the Atari-Forum wiki

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [DEGAS image](../d/degas-image.md)

## Technical specification

Numbers have the high byte first.

The file is a list of steps. Each step starts with the number of its changes (2 bytes). A 0 there ends the file. A change has 6 bytes:

| Size | Meaning |
|---|---|
| 2 | place in the screen memory of 32000 bytes: a multiple of 4 from 0 to 31996 |
| 4 | bits to flip there, an exclusive or |

Since the bits are flipped, the film can also run backwards with the same data. When nothing changes, a step still has one change, with place 0 and no bits.

## Open questions and notes

- The page rests on the maker's description. It doesn't give the speed.

## Sources

- Date: <https://temlib.org/AtariForumWiki/index.php?title=Cybermate_Delta_Animation_file_format&action=raw>
- [The maker's description](https://temlib.org/AtariForumWiki/index.php?title=Cybermate_Delta_Animation_file_format&action=raw)
