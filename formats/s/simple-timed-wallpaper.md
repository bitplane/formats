---
id: simple-timed-wallpaper
name: "Simple Timed Wallpaper"
also_known_as: ["STW"]
kinds: ["animation"]
extensions: ["stw"]
mime_types: []
platforms: ["Linux", "Unix"]
developers: ["Alexander F. Rødseth"]
first_released: "2019"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool; library"
status: researched
needs: []
---

# Simple Timed Wallpaper

A short text file that says which background picture a desktop shows at which time of day. It holds no pixels itself. It was made as a simpler form of [GNOME's XML list](../g/gnome-timed-wallpaper.md).

## How to recognise it

Text that begins with `stw:` and a version, such as `stw: 1.0`.

## Versions and variants

Version 1.0 is the only one in the specification.

## What opens it

| Program | What it does |
|---|---|
| [wallutils](https://github.com/xyproto/wallutils/blob/3aa1716cc483790e3e2658ed3fac35034090522a/pkg/simpletimed/stw-1.0.0.md) | the author's tools for backgrounds. `xml2stw` makes the files from GNOME's lists |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Simple Timed Wallpaper Format Spec, version 1.0.0](https://github.com/xyproto/wallutils/blob/3aa1716cc483790e3e2658ed3fac35034090522a/pkg/simpletimed/stw-1.0.0.md)

## Samples

- The specification has two complete examples

## Original software

None recorded yet.

## Related formats

- [GNOME timed wallpaper](../g/gnome-timed-wallpaper.md): the XML form

## Technical specification

From the author's specification. The text is UTF-8. A line is a field or a time.

| Line | Meaning |
|---|---|
| `stw: 1.0` | version. Must be there |
| `name: …` | a name |
| `format: …` | a pattern for file names. `%s` in it stands for the names in the lines below |
| `@08:00: a` | show picture a from 08:00 |
| `@10:00-12:00: a .. b` | fade from a to b between 10:00 and 12:00 |
| `@10:00-12:00: a .. b \| overlay` | the same. `overlay` is the only kind of fade |

Hours and minutes have two digits. File names have no quotation marks and may have spaces. The second time of a fade is no longer part of it. The author advises ten steps for a fade, however long it is.

## Open questions and notes

None recorded yet.

## Sources

- [Simple Timed Wallpaper Format Spec, version 1.0.0](https://github.com/xyproto/wallutils/blob/3aa1716cc483790e3e2658ed3fac35034090522a/pkg/simpletimed/stw-1.0.0.md), dated 12 March 2019
