---
id: aperture-library
name: "Aperture library"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["aplibrary", "apalbum", "apfolder", "apversion", "apmaster", "apvolume", "apdb"]
mime_types: []
platforms: ["macOS"]
developers: ["Apple"]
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
needs: ["date", "specification", "versions", "samples"]
---

# Aperture library

The collection of Apple's photo program Aperture. It is a folder that the Mac shows as one file. It holds the original photos, smaller copies, a database, and one property list for every photo, version, album and folder. A single `.apalbum` file is one album: a name and a list of photo identifiers, with no pictures in it.

## How to recognise it

A folder with the ending `.aplibrary`. Its `Info.plist` has the bundle identifier `com.apple.Aperture.library`. Inside are the folders `Database`, `Masters`, `Previews` and `Thumbnails`.

The files with the endings below are property lists, in Apple's binary or XML form.

## Versions and variants

- aplib-extractor reads version 3 up to 3.6, the last one.
- OpenLens was checked by its author against a library of version 3.6.
- Some libraries hold a file `AlbumData.xml` with the list of albums and photos for other programs.

## What opens it

| Program | What it does |
|---|---|
| aplib-extractor (Rust) | reads folders, albums, photos and versions with their data |
| OpenLens (Swift, macOS) | reads libraries and writes ratings, keywords, albums and new photos |
| exportApertureLibrary (Python) | copies the photos out, following `AlbumData.xml` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The Aperture library format](https://github.com/danielsza/OpenLens/blob/dc9e66e1bfd2c92342248472711492a1137f3161/docs/aperture-format.md), a description by the author of OpenLens
- aplib-extractor: [library.rs](https://github.com/hfiguiere/aplib-extractor/blob/149261aadb7ad59ba729218cf6d5e8fcff3afdaa/src/library.rs), [album.rs](https://github.com/hfiguiere/aplib-extractor/blob/149261aadb7ad59ba729218cf6d5e8fcff3afdaa/src/album.rs), [folder.rs](https://github.com/hfiguiere/aplib-extractor/blob/149261aadb7ad59ba729218cf6d5e8fcff3afdaa/src/folder.rs), [master.rs](https://github.com/hfiguiere/aplib-extractor/blob/149261aadb7ad59ba729218cf6d5e8fcff3afdaa/src/master.rs), [version.rs](https://github.com/hfiguiere/aplib-extractor/blob/149261aadb7ad59ba729218cf6d5e8fcff3afdaa/src/version.rs)

## Samples

None recorded yet.

## Original software

Aperture by Apple, for the Mac. It is no longer sold; its last version was 3.6.

## Related formats

- [Lightroom preview](../l/lightroom-preview-lrprev.md), from a rival program

## Technical specification

### Folder

| Path | Contents |
|---|---|
| `Info.plist` | version of the program and bundle identifier |
| `Database/apdb/Library.apdb` | the main database, in SQLite form |
| `Database/apdb/` | further databases for properties, small pictures, history and faces |
| `Database/DataModelVersion.plist` | version of the data model; aplib-extractor was written mostly from version 110. In the 3.6 library that OpenLens describes the file lies in `Aperture.aplib` |
| `Database/Albums/*.apalbum` | albums |
| `Database/Folders/*.apfolder` | folders and projects |
| `Database/Volumes/*.apvolume` | disks that hold photos outside the library |
| `Database/Versions/year/month/day/import/photo/` | `Master.apmaster` and `Version-0.apversion`, `Version-1.apversion` … |
| `Database/Keywords.plist` | keywords |
| `Masters/year/month/day/import/` | the original photo files |
| `Previews`, `Thumbnails` | JPEG copies |

### Album

The property list has two parts:

- `InfoDictionary` with `uuid`, `name`, `folderUuid` (where the album is), `albumType`, `albumSubclass`, `sortKeyPath`, `sortAscending`, `createDate` and some switches
- `versionUuids`, a list of the photos

`albumSubclass` is 1 for the hidden album of a folder, 2 for a smart album, which is filled by a search, and 3 for an album filled by the user.

### Photo

`Master.apmaster` describes the imported file: `fileName`, `imagePath` (counted from `Masters`), `projectUuid`, `type`, `fileSize`, dates and colour space. `fileIsReference` says that the file lies outside the library.

`Version-N.apversion` describes one state of the photo: `masterUuid`, `versionNumber`, `mainRating`, `isFlagged`, `colorLabelIndex`, `rotation`, `keywords`, and the groups `exifProperties` and `iptcProperties`. Version 0 is the untouched photo, version 1 the first one that can be edited.

### Database

The tables start with `RK`: `RKFolder`, `RKMaster`, `RKVersion`, `RKAlbum`, `RKKeyword`, `RKImageAdjustment`. They repeat what the property lists say. `folderType` is 1 for a folder and 2 for a project.

Times are seconds since 1 January 2001.

## Open questions and notes

- Edits are kept as a list of settings, not as changed pixels. Neither reader explains these settings yet.
- Still to find: the form of the edits
- Still to find: libraries before version 3

## Sources

- Date: no source
- [aplib-extractor: README](https://github.com/hfiguiere/aplib-extractor/blob/149261aadb7ad59ba729218cf6d5e8fcff3afdaa/README.md) and [plutils.rs](https://github.com/hfiguiere/aplib-extractor/blob/149261aadb7ad59ba729218cf6d5e8fcff3afdaa/src/plutils.rs)
- [OpenLens: README](https://github.com/danielsza/OpenLens/blob/dc9e66e1bfd2c92342248472711492a1137f3161/README.md) and [ApertureLibrary.swift](https://github.com/danielsza/OpenLens/blob/dc9e66e1bfd2c92342248472711492a1137f3161/Sources/OpenLensKit/Reader/ApertureLibrary.swift)
- [exportApertureLibrary.py](https://github.com/nilsh7/exportApertureLibrary/blob/9fd14554f9d0f46fbc94e315c09f8c1433445b4b/exportApertureLibrary.py) and [its README](https://github.com/nilsh7/exportApertureLibrary/blob/9fd14554f9d0f46fbc94e315c09f8c1433445b4b/README.md)
- [The Aperture library format](https://github.com/danielsza/OpenLens/blob/dc9e66e1bfd2c92342248472711492a1137f3161/docs/aperture-format.md)
- [library.rs](https://github.com/hfiguiere/aplib-extractor/blob/149261aadb7ad59ba729218cf6d5e8fcff3afdaa/src/library.rs)
- [album.rs](https://github.com/hfiguiere/aplib-extractor/blob/149261aadb7ad59ba729218cf6d5e8fcff3afdaa/src/album.rs)
- [folder.rs](https://github.com/hfiguiere/aplib-extractor/blob/149261aadb7ad59ba729218cf6d5e8fcff3afdaa/src/folder.rs)
- [master.rs](https://github.com/hfiguiere/aplib-extractor/blob/149261aadb7ad59ba729218cf6d5e8fcff3afdaa/src/master.rs)
- [version.rs](https://github.com/hfiguiere/aplib-extractor/blob/149261aadb7ad59ba729218cf6d5e8fcff3afdaa/src/version.rs)
