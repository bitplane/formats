---
id: incredimail-notifier
name: "IncrediMail notifier"
also_known_as: []
kinds: ["animation", "document, catalogue or container"]
extensions: ["imn"]
mime_types: []
platforms: ["Windows"]
developers: ["IncrediMail"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["specification", "date", "samples"]
---

# IncrediMail notifier

A small animated figure of the mail program IncrediMail that shows whether new mail has come. It consists of four Flash films and a text file.

## How to recognise it

How the packed `.imn` file begins is not known here. Unpacked, a notifier is a folder with `content.ini` and four `.swf` files.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| IncrediMail | shows the notifier |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Recovered IncrediMail notifiers](https://github.com/Drarig29/incredimail-notifiers/blob/4475f078cd65558e3c544750e8cc43deccfeca5b/README.md), three unpacked examples

## Samples

- [Three unpacked notifiers](https://github.com/Drarig29/incredimail-notifiers/tree/4475f078cd65558e3c544750e8cc43deccfeca5b)

## Original software

- [IncrediMail XE](https://archive.org/details/incredimail-xe-setup) (2003)
- [IncrediMail CD](https://archive.org/details/IncrediMail_CD) (2007)
- [IncrediMail 5.80](https://archive.org/details/incredi-mail-setup_202310)
- [IncrediMail 6.6.0](https://archive.org/details/incredi-mail-setup-nl5328)

None of them was opened for this page.

## Related formats

None known.

## Technical specification

### `content.ini`
A Windows settings file.

| Section and name | Meaning |
| --- | --- |
| `[General]` `ID` | unique number |
| `Type` | `Notifier` |
| `File` | name of the packed file, ending in `.imn` |
| `Display`, `Category`, `Collection` | names shown to the user |
| `Thumbnail` | a GIF picture as preview |
| `[$\]` `Width`, `Height` | size in pixels, in the example 460 by 60 |
| `ScenesCount` | number of films, 4 |
| `HideWhenNoMail` | whether the figure is hidden without mail |
| `PreviewScene`, `PreviewFrame` | which film and which picture of it to show in the list |
| `[$\Scene0]` to `[$\Scene3]` | `Name` and `File` of each film |
| `[Version]` `Number` | `4.0` in the example |
| `[$/German]` and others | the shown names in other languages |

The four films have the names `GotMail`, `HaveMail`, `MoreMail` and `ReadMail`.

## Open questions and notes

- The section `[X-Extensions]` holds long values, `IMBL1` to `IMBL3`. What they are for is not known here.
- IncrediMail has more packed files of its own: `.ime`, `.imi` and `.rsr`. Lists name them, but no description was found.
- Still to find: how the imn file packs its parts
- Still to find: the other IncrediMail files ime, imi and rsr

## Sources

- Date: no source
- [The example "Cursor", `content.ini`](https://github.com/Drarig29/incredimail-notifiers/blob/4475f078cd65558e3c544750e8cc43deccfeca5b/Cursor/content.ini)
- [Recovered IncrediMail notifiers](https://github.com/Drarig29/incredimail-notifiers/blob/4475f078cd65558e3c544750e8cc43deccfeca5b/README.md)
