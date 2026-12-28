---
id: planner-5d-project
name: "Planner 5D project"
also_known_as: ["P5D"]
kinds: ["3D model or scene"]
extensions: ["p5d"]
mime_types: []
platforms: ["Windows", "Android", "iOS"]
developers: ["Planner 5D"]
first_released: "<=2018"
date_basis: "sourced limit: a project file put on GitHub on 17 October 2018"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["reverse engineering"]
---

# Planner 5D project

Floor plans and furnished rooms of Planner 5D, a program for planning homes in 2D and 3D that runs on the web, on phones and on computers.

## How to recognise it

By TrID's list, made from 8 files, the file starts with `{"hash":"`. So it is JSON text. Of two samples the first begins just so; the second has a new line and a tab between `{` and `"hash"`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Planner 5D](https://planner5d.com) (closed) | the program itself |

## Documentation

No description was found.

- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/p5d.trid.xml)

## Samples

- In repositories of users: [`k.p5d`](https://github.com/tuturis/planner5d-preview-service/blob/97fa5fb9bc569eacca8075e480df47ba77b29dc7/migrations/k.p5d) (2,561 bytes), [`Naujas.p5d`](https://github.com/LaurynasRagelskis/planner5d/blob/a1ac0751fb1b1b9c07b670fca0ec7c0bb289e171/uzduotis/Naujas.p5d) (3,395 bytes), [`Demo-3.p5d`](https://github.com/LaurynasRagelskis/planner5d/blob/a1ac0751fb1b1b9c07b670fca0ec7c0bb289e171/uzduotis/Demo-3.p5d) (7,694 bytes), [`Demo-2.p5d`](https://github.com/LaurynasRagelskis/planner5d/blob/a1ac0751fb1b1b9c07b670fca0ec7c0bb289e171/uzduotis/Demo-2.p5d) (43,767 bytes)

## Original software

- [Planner 5D](https://planner5d.com), the maker's site
- [Planner 5D 1.21.7 for Android](https://archive.org/details/planner-5d-1-21-7) at the Internet Archive
- [Planner 5D 2.9.2 for iOS](https://archive.org/details/planner_5d_2.9.2_ios_7.1) at the Internet Archive

## Related formats

None known.

## Technical specification

The layout isn't described anywhere that was found. It is plain JSON, so a file can simply be read. TrID's list gives words that stand in all its files. Among them are `project`, `version`, `currentFloor`, `ground`, `className`, `materials`, `texture`, `height`, `indoor`, `outdoor`, `readOnly` and `autoInc`; the list has them in capitals, so the real spelling may differ.

## Open questions and notes

- Whether the file holds the furniture itself or only the names of things in the maker's catalogue
- The first word in the file is `hash`. What it is counted over isn't known

## Sources

- Date: [`k.p5d`](https://github.com/tuturis/planner5d-preview-service/blob/97fa5fb9bc569eacca8075e480df47ba77b29dc7/migrations/k.p5d), put on GitHub on 17 October 2018
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/p5d.trid.xml)
