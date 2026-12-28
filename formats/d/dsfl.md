---
id: dsfl
name: "DSFL"
also_known_as: ["Danish DSFL", "DSFL-format"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["dsf", "dsfl"]
mime_types: []
platforms: []
developers: ["Dansk Selskab for Fotogrammetri og Landmåling"]
first_released: "<=1992"
date_basis: "sourced limit: the [paper of 1992](https://www.isprs.org/proceedings/XXIX/congress/part4/100_XXIX-part4.pdf), which says that it was designed in the early 1980s"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["original software"]
---

# DSFL

The Danish exchange format for maps and survey data. It is text made of short commands that start with a percent sign. A command can set the kind of the objects that follow, give them attributes, or draw a line or an area.

## How to recognise it

- Text full of commands such as `%H3`, `%KG4`, `%U1` and `%L1KR`
- The commands at the start begin with `%H` or `%B`. The file ends with `%S`

## Versions and variants

A version from about 1992 added colours, line styles, frames and grid points.

## What opens it

| Program | What it does |
|---|---|
| [dsfl2gis](https://github.com/lethorable/dsfl2gis) | free Python script, turns it into files for map programs. Leaves out arcs, splines and circles |
| [FME](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/dsfl/dsfl.htm) | commercial converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Exchange of data](https://www.isprs.org/proceedings/XXIX/congress/part4/100_XXIX-part4.pdf), a paper on the format from the ISPRS congress of 1992
- [dsfl2gis.py](https://github.com/lethorable/dsfl2gis/blob/c93a3444c5c8eeef68e0f529f69969182bfa8397/dsfl2gis.py), a reader, its [code table](https://github.com/lethorable/dsfl2gis/blob/c93a3444c5c8eeef68e0f529f69969182bfa8397/codetable.txt) and [README](https://github.com/lethorable/dsfl2gis/blob/c93a3444c5c8eeef68e0f529f69969182bfa8397/README.md). The README says that the specification is offered at [geoforum.dk](https://geoforum.dk/publikationer/)

## Samples

[dsfl2gis](https://github.com/lethorable/dsfl2gis/tree/c93a3444c5c8eeef68e0f529f69969182bfa8397) comes with a sample, `test.dsf`.

## Original software

None found. In December 2026 archive.org was searched for the name of the format and of the society behind it, and one web search was made.

## Related formats

- [National Transfer Format](../n/national-transfer-format.md), the British exchange format

## Technical specification

The file is one stream of commands. Each starts with `%`, and its values follow, divided by spaces. Line ends mean no more than a space.

| Command | |
|---|---|
| `%H…` | head: coordinate system, order of coordinates, giver, receiver, date, area covered |
| `%H3 YXZ` | order of the coordinates. Others are `XYZ`, `NEH`, `ENH`, or two letters without height |
| `%B` | comment |
| `%K…` | kind of object: a letter and a number |
| `%U…` | its subdivision |
| `%N` | number of an accuracy group |
| `%Dnnnn value` | sets attribute nnnn |
| `%Dnnnn` | ends attribute nnnn |
| `%D` | ends all attributes |
| `%P1K` | point |
| `%L1KR` | line through the points that follow |
| `%F1KR` | area |
| `%F4KR` | hole in the area before it |
| `%T…` | text |
| `%AF`, `%AT`, `%AS` | change: the object to change follows, the new state follows, end of the change |
| `%S` | end of the data |

There are also commands for arcs, splines and circles, not listed here.

Kind and attributes stay in force until they are changed or ended. A writer that forgets to end the attributes of a house gives them to the lake that follows.

Example, a house outline:

```
%H3 YXZ
%D111 217           %B municipality
%D131 Snerlevej     %B road
%D132 5a            %B house number
%KG4 %U1            %B building, by its roof line
%L1KR 123617.42 76212.19 21.12
      123620.10 76215.00 21.12
%D %S
```

With `YXZ`, each point is y, x and height.

## Open questions and notes

- The paper and dsfl2gis agree on `%H3`, `%K`, `%U`, `%D`, `%L1KR` and `%S`. The other shapes come from the script
- The second point in the example was made up to show a line
- The format's official description wasn't opened

## Sources

- [Exchange of data](https://www.isprs.org/proceedings/XXIX/congress/part4/100_XXIX-part4.pdf)
- [dsfl2gis.py](https://github.com/lethorable/dsfl2gis/blob/c93a3444c5c8eeef68e0f529f69969182bfa8397/dsfl2gis.py)
- [code table](https://github.com/lethorable/dsfl2gis/blob/c93a3444c5c8eeef68e0f529f69969182bfa8397/codetable.txt)
- [README](https://github.com/lethorable/dsfl2gis/blob/c93a3444c5c8eeef68e0f529f69969182bfa8397/README.md)
- [geoforum.dk](https://geoforum.dk/publikationer/)
