---
id: charisma-3d-animation
name: "Charisma 3D Animation System files (CHA, CHO)"
also_known_as: []
kinds: ["3D model or scene", "animation"]
extensions: ["cha", "cho"]
mime_types: []
platforms: ["Windows"]
developers: ["Blue Byte"]
first_released: "<=1998"
date_basis: "sourced limit: the files in the [demo of Game, Net & Match!](https://archive.org/details/gnmdemo_zip) are dated 1998"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "specification", "documentation", "software that opens it"]
---

# Charisma 3D Animation System files (CHA, CHO)

Moving figures with a skeleton for games on Blue Byte's Extreme Vision engine, according to TrID. The tennis game Game, Net & Match! of 1998 uses them. `.cho` holds the model and `.cha` its movement.

## How to recognise it

| Ending | Start of the file | Files behind the definition |
|---|---|---|
| `.cha` | hex `01 00 00 00 16 00 00 00`, then `KeyFramedAnimationDesc` | 82 |
| `.cho` | hex `01 00 00 00 0D 00 00 00`, then `V100ModelDesc`; `V100PartDesc` at offset 33 | 75 |

This is from [TrID's list](https://mark0.net/soft-trid-deflist-c.html).

## Versions and variants

None recorded.

## What opens it

No program was found that opens it.

## Documentation

No description was found.

## Samples

- 95 files in `GNM/OBJECTS` of the [demo of Game, Net & Match!](https://archive.org/details/gnmdemo_zip), for example `ANGER.cha` and `referee.cho`

## Original software

- [Game, Net & Match!, demo](https://archive.org/details/gnmdemo_zip) (1998)
- [Game, Net & Match!](https://archive.org/details/tennis-game-net-match), image of the disc

Both are games that use the files. The animation program itself was not found.

## Related formats

- [Charisma presentation (CH4)](../c/charisma-presentation.md): another program called Charisma

## Technical specification

Not described. The number before each name is the length of the name: 22 and 13. TrID's strings also name `SkeletonDesc` and `SkeletonNode`.

## Open questions and notes

None recorded yet.

## Sources

- [Game, Net & Match! demo](https://archive.org/details/gnmdemo_zip): list of files
