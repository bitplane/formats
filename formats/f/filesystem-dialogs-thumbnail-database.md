---
id: filesystem-dialogs-thumbnail-database
name: "Filesystem Dialogs thumbnail database"
also_known_as: ["Thumbs Filesystem Dialogs.db"]
kinds: ["document, catalogue or container", "raster"]
extensions: ["db"]
mime_types: []
platforms: ["Windows"]
developers: ["3delite"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples", "specification"]
---

# Filesystem Dialogs thumbnail database

A store of small preview pictures, kept by programs that use the Filesystem Dialogs library for Delphi. It uses the layout of the ID3v2 tags in MP3 files, with frames of its own.

## How to recognise it

The file is in most cases called `Thumbs Filesystem Dialogs.db`. The maker says the layout is that of an ID3v2 tag, and its first frame has the name `CATA`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Filesystem Dialogs library, by 3delite (Delphi) | reads and writes the database |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Thumbnail Database format description](https://www.3delite.hu/Object%20Pascal%20Developer%20Resources/filesystemdialogs_thumbnail.html), by the maker of the library

## Samples

None recorded yet.

## Original software

Filesystem Dialogs, a library for file windows in Delphi programs, by 3delite.

## Related formats

- [Windows thumbnail cache](../w/windows-thumbnail-cache.md), the `Thumbs.db` of Windows, which has another layout

## Technical specification

The file is one ID3v2 tag. The description doesn't say which version of ID3v2. It gives these frames:

| Frame | Contents |
|---|---|
| `CATA` | the list of all files, as text; it comes first |
| `INFO` | the version and further details, such as the number of values in `CATA`; it comes second |
| `THUM` | one preview picture, mostly a [PNG](../p/png.md) file |
| `SESC` | stored sound samples, for previews of sound files; compressed |

### The list
`CATA` has four lines for each file:

1. file name with its full path
2. size of the file, used to notice when the file has changed
3. width of the original picture, or -1 if it is not a picture
4. height of the original picture, or -1

The `THUM` frames stand in the same order as the files in the list. A `THUM` frame may be compressed, and then the flag of the frame says so. The file can be up to 256 MB.

## Open questions and notes

- Because the list has full paths, one database can serve one folder or many.
- The text encoding of the list is not given.
- No second reader was found.
- Still to find: contents of the INFO frame

## Sources

- Date: no source
- [Thumbnail Database format description](https://www.3delite.hu/Object%20Pascal%20Developer%20Resources/filesystemdialogs_thumbnail.html)
