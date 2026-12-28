---
id: desi-label
name: "DESI telephone label (DSI)"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["dsi"]
mime_types: []
platforms: ["Windows"]
developers: ["DESI Telephone Labels"]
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

# DESI telephone label (DSI)

Labels for the keys of office telephones, made with the DESI Labeling System.

## How to recognise it

The file is an SQLite database, so it starts with `SQLite format 3` and a zero byte. In its table `meta`, the entry `kind` is `dsi`.

## Versions and variants

The entry `versions` in the table `meta` lists the versions of the layout that the file has gone through. New files start with 300, and version 3.8 of the program raises them to 303.

## What opens it

| Program | What it does |
|---|---|
| [DESI Labeling System](https://labels.desi.com/index/page/static/subpage/downloads) (Windows, closed, free) | the program itself |
| [Keystrip](https://github.com/ajthom90/keystrip/blob/d0f83800156bcc876beb1ed5b2cc1c5b9b8c057d/README.md) (macOS, iPadOS and iOS, open source) | shows, changes and saves the labels of Allworx 9212 and 9224 telephones; leaves pictures alone |

## Documentation

- [Description on Free Download Manager](https://en.freedownloadmanager.org/Windows-PC/DESI-Labeling-System-FREE.html): names the ending `.dsi`
- [Description of the format](https://github.com/ajthom90/keystrip/blob/d0f83800156bcc876beb1ed5b2cc1c5b9b8c057d/docs/superpowers/specs/2026-09-22-keystrip-design.md), part of Keystrip (2026), from a file of the program and from the statements inside version 3.8.23 of the program

## Samples

- [`sample.dsi`](https://github.com/ajthom90/keystrip/raw/d0f83800156bcc876beb1ed5b2cc1c5b9b8c057d/KeystripCore/Tests/KeystripCoreTests/Fixtures/sample.dsi) (33,792 bytes): made by the author of Keystrip for tests, with invented names, not by the DESI program

## Original software

- [DESI Labeling System 3](https://labels.desi.com/index/page/static/subpage/downloads), the maker's download page, with packages for 32-bit and 64-bit Windows and a link to the user guide

## Related formats

None known.

## Technical specification

An SQLite 3 database with its text in UTF-16 (low byte first) and pages of 1,024 bytes. It is not encrypted. It has five tables:

| Table | Content |
|---|---|
| `meta` | `kind` and `versions`, as above |
| `extension` | one row for each telephone: `id` (its number, or the name of a template), `typecode` (the model, such as `AWX9212`), `name`, and `modified`, the time as `20250829T103509` |
| `field` | one row for each label that isn't blank: the telephone, `field_id` and `content` |
| `selections` | the telephone selected in the program |
| `graphics` | pictures: `hash`, `file_size`, `original_name` and the file itself in `content` |

For the two Allworx models, `field_id` is 4796 for the strip with the name, and 5096 + 1000 × (k − 1) for key k. Numbers from 1 to 1024 are for comments.

The text of a label is a short RTF text, always built in the same way:

```
{\rtf1\ansi{\fonttbl{\f0\ftnil Arial;}}{\colortbl\red0\green0\blue0;}\f0\cf0\fs18\qc\b Park\par 703}
```

`\ftnil` is not a word of standard RTF, but the program writes it so.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Description on Free Download Manager](https://en.freedownloadmanager.org/Windows-PC/DESI-Labeling-System-FREE.html)
- [Description of the format](https://github.com/ajthom90/keystrip/blob/d0f83800156bcc876beb1ed5b2cc1c5b9b8c057d/docs/superpowers/specs/2026-09-22-keystrip-design.md) in Keystrip
