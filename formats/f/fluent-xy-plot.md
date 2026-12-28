---
id: fluent-xy-plot
name: "Fluent XY plot (XY)"
also_known_as: ["XY"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["xy"]
mime_types: []
platforms: ["Windows", "Linux"]
developers: ["Fluent", "Ansys"]
first_released: "<=2017"
date_basis: "sourced limit: [ANSYS Fluent User's Guide, Release 18.1](https://archive.org/details/ANSYSFluentUsersGuide), 2017"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Fluent XY plot (XY)

Curves of a graph from Fluent, a program that computes the flow of gases and liquids. The file is plain text with the points of each curve and the words for the title and the axes.

## How to recognise it

The first line is `(title "...")`, and a line `(labels "..." "...")` follows with the names of the two axes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Fluent (Ansys) | writes and reads the files |
| [fluentxy](https://github.com/bryanwweber/fluentxy/tree/fa4b574255c3752083c418036f8167706e755025) (open source) | reads the curves in Python |
| [cffview](https://github.com/aiwaonly/cffview/tree/f31d9b4b3eb54925c5385027d1ac38cbe5db1c00) (open source) | shows Fluent files, and has a sample of this one |

## Documentation

- [ANSYS Fluent User's Guide, Release 18.1](https://archive.org/details/ANSYSFluentUsersGuide), 2017: section 31.9.6, "XY Plot File Format", page 1850

## Samples

- [x-vel-center.xy](https://github.com/mike-brown/ponds-online/blob/1c319aba8e758e074ba335227102017ec170e5fb/docs/vis/x-vel/x-vel-center.xy)
- [temperature.xy](https://github.com/aiwaonly/cffview/blob/f31d9b4b3eb54925c5385027d1ac38cbe5db1c00/examples/temperature.xy)

## Original software

Fluent is sold by Ansys. No old copy was looked for.

## Related formats

- [GAMBIT database (DBS)](../g/gambit-database.md): models of GAMBIT, the program that prepares shapes for Fluent
- [XY quilting path](../x/xy-quilting-path.md): another format with the same ending

## Technical specification

The title and the labels must come first. Each curve then stands in its own brackets:

- It begins with `((`, then a list of settings in brackets, such as `(xy/key/label "...")` for its name in the legend or `(xy/line/pattern "...")` for its line. The settings can be left out.
- Then come the points, an x and a y for each.
- A closing bracket ends the curve.

## Open questions and notes

None recorded yet.

## Sources

- [ANSYS Fluent User's Guide, Release 18.1](https://archive.org/details/ANSYSFluentUsersGuide)
