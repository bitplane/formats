---
id: freedesktop-thumbnail
name: "Freedesktop.org thumbnail"
also_known_as: ["Thumbnail Managing Standard"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["png"]
mime_types: ["image/png"]
platforms: ["Linux"]
developers: ["Jens Finke", "Olivier Sessink"]
first_released: "2001"
date_basis: "sourced: [the history in the standard](https://specifications.freedesktop.org/thumbnail-spec/latest/), first public version in July 2001"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Freedesktop.org thumbnail

The small previews that Linux desktops such as GNOME and KDE keep in the user's cache folder. Each one is a normal PNG file. Its name is worked out from the address of the original file, and text notes inside tell which file it belongs to.

## How to recognise it

A PNG file with a text note `Thumb::URI`. It lies in a folder such as `~/.cache/thumbnails/normal`, and its name has 32 hexadecimal digits before `.png`.

## Versions and variants

- **Four sizes**, each in a folder of its own. The largest side of the picture has at most this many pixels:

| Folder | Pixels |
|---|---|
| `normal` | 128 |
| `large` | 256 |
| `x-large` | 512 |
| `xx-large` | 1024 |

- **Failed:** the folder `fail` has a folder for each program. The files in it say that this program couldn't make a preview.
- **Shared:** a folder `.sh_thumbnails` beside the originals, for example on a CD-ROM. It has the same folders inside.

## What opens it

| Program | What it does |
|---|---|
| Any PNG viewer | shows the picture |
| [gnome-desktop](https://github.com/GNOME/gnome-desktop/blob/6a16e56d21f43ef3b996c6c59745805f24612dbe/libgnome-desktop/gnome-desktop-thumbnail.c) (C) | reads and writes; the library of GNOME |
| [KIO](https://github.com/KDE/kio/blob/11e71c756465d849f5b849e3f05db28d3e08b4b4/src/gui/thumbnailcache_p.cpp) (C++) | reads; the library of KDE |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Thumbnail Managing Standard](https://specifications.freedesktop.org/thumbnail-spec/latest/), version history and contents
- [Thumbnail Directory](https://specifications.freedesktop.org/thumbnail-spec/latest/directory.html)
- [Thumbnail Creation](https://specifications.freedesktop.org/thumbnail-spec/latest/creation.html): the PNG file and its notes
- [Thumbnail Saving](https://specifications.freedesktop.org/thumbnail-spec/latest/thumbsave.html): the file name
- [Detect Modifications](https://specifications.freedesktop.org/thumbnail-spec/latest/modifications.html): when a preview is out of date
- [Thumbnail Creation Failures](https://specifications.freedesktop.org/thumbnail-spec/latest/failures.html)
- [Shared Thumbnail repositories](https://specifications.freedesktop.org/thumbnail-spec/latest/shared.html)
- [gnome-desktop-thumbnail.c](https://github.com/GNOME/gnome-desktop/blob/6a16e56d21f43ef3b996c6c59745805f24612dbe/libgnome-desktop/gnome-desktop-thumbnail.c)
- [thumbnailcache_p.cpp](https://github.com/KDE/kio/blob/11e71c756465d849f5b849e3f05db28d3e08b4b4/src/gui/thumbnailcache_p.cpp) of KIO

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PNG](../p/png.md)
- [XV thumbnail](../x/xv-thumbnail.md), an older kind of preview on Unix
- [Windows thumbnail cache](../w/windows-thumbnail-cache.md), the same job on Windows

## Technical specification

**Picture.** A PNG file with 8 bits for each channel, not interlaced and with an alpha channel. It keeps the shape of the original, so the shorter side may be smaller. If the original says how it should be turned, the preview is already turned.

**Name.** The file name is the MD5 sum of the address of the original, not of its content, as 32 hexadecimal digits. The address is a full URI such as `file:///home/jens/photos/me.png`. In a shared folder it is `./` and the name of the file.

**Notes.** They are `tEXt` parts of the PNG file. The standard names these:

| Name | Value | Needed |
|---|---|---|
| `Thumb::URI` | address of the original | yes |
| `Thumb::MTime` | time of the last change of the original, in seconds since 1 January 1970 | yes |
| `Thumb::Size` | size of the original in bytes | no |
| `Thumb::Mimetype` | type of the original | no |
| `Thumb::Image::Width`, `Thumb::Image::Height` | size of the original in pixels | no |
| `Thumb::Document::Pages` | number of pages | no |
| `Thumb::Movie::Length` | length of a film in seconds | no |
| `Software`, `Description` | as in every PNG file | no |

In a shared folder even the first two may be missing. Notes of single programs start with `X-` and the name of the program.

A preview is out of date if its time isn't exactly the time of the original, also when the original is older. If the size is given, it must be the same too.

**Failed previews** are PNG files without a real picture, but with the notes for address and time. The name of the folder has the program and its version. GNOME writes a picture of 1 × 1 pixel.

## Open questions and notes

- Versions of the standard before 0.8 of 2012 had another place for the folder.
- `x-large` and `xx-large` came with version 0.9.0 in December 2020.
- The front page says version 0.8.0 of May 2012, but the history below it goes to 0.9.0.
- The time has a step of one second only. The standard says that files with the same time may be mixed up if `Thumb::Size` is missing.

## Sources

- [Thumbnail Managing Standard](https://specifications.freedesktop.org/thumbnail-spec/latest/)
- [Thumbnail Directory](https://specifications.freedesktop.org/thumbnail-spec/latest/directory.html)
- [Thumbnail Creation](https://specifications.freedesktop.org/thumbnail-spec/latest/creation.html)
- [Thumbnail Saving](https://specifications.freedesktop.org/thumbnail-spec/latest/thumbsave.html)
- [Detect Modifications](https://specifications.freedesktop.org/thumbnail-spec/latest/modifications.html)
- [Thumbnail Creation Failures](https://specifications.freedesktop.org/thumbnail-spec/latest/failures.html)
- [Shared Thumbnail repositories](https://specifications.freedesktop.org/thumbnail-spec/latest/shared.html)
- [gnome-desktop-thumbnail.c](https://github.com/GNOME/gnome-desktop/blob/6a16e56d21f43ef3b996c6c59745805f24612dbe/libgnome-desktop/gnome-desktop-thumbnail.c)
- [thumbnailcache_p.cpp](https://github.com/KDE/kio/blob/11e71c756465d849f5b849e3f05db28d3e08b4b4/src/gui/thumbnailcache_p.cpp)
