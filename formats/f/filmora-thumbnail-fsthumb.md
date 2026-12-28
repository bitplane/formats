---
id: filmora-thumbnail-fsthumb
name: "Filmora thumbnail (fsthumb)"
also_known_as: []
kinds: ["raster"]
extensions: ["fsthumb"]
mime_types: []
platforms: ["Windows"]
developers: ["Wondershare"]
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
needs: ["date", "samples", "documentation"]
---

# Filmora thumbnail (fsthumb)

The small cover picture inside a project of Filmora, the video editor of Wondershare. The project file `.wfp` is a ZIP archive, and this picture is one of the files in it.

## How to recognise it

The extension is `.fsthumb`. In a project the picture is named `thumb.fsthumb`, at the top or in the folder `cover`. Its first bytes were not found in any source.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Filmora | the maker's program |
| [ShellThumbs](https://github.com/jishnu-kv/ShellThumbs/blob/35015daadf5842815af47cbf2c3d2aef67e1eeff/src/formats/zipdoc/ZipDocRender.cpp) | open source, for Windows; takes the picture out of a `.wfp` file and shows it as the thumbnail of the project |

## Documentation

- [ZipDocRender.cpp](https://github.com/jishnu-kv/ShellThumbs/blob/35015daadf5842815af47cbf2c3d2aef67e1eeff/src/formats/zipdoc/ZipDocRender.cpp) of ShellThumbs: the names of the picture in the archive
- [mapping.py](https://github.com/mikecann/automate-filmora/blob/4469d9695810331e333615deaf4a3da76e436e5b/filmora_wfp/mapping.py) of automate-filmora: calls it the cover thumbnail

## Samples

None recorded yet.

## Original software

- [Filmora](https://filmora.wondershare.com/): the maker's page, with the download

It was not opened for this page.

## Related formats

None known.

## Technical specification

None was found. ShellThumbs hands the file on as a picture without changing it, so it is probably an ordinary picture under another name.

## Open questions and notes

- Which picture format is inside is open.

## Sources

- Date: no source
- [ZipDocRender.cpp](https://github.com/jishnu-kv/ShellThumbs/blob/35015daadf5842815af47cbf2c3d2aef67e1eeff/src/formats/zipdoc/ZipDocRender.cpp)
- [mapping.py](https://github.com/mikecann/automate-filmora/blob/4469d9695810331e333615deaf4a3da76e436e5b/filmora_wfp/mapping.py)
