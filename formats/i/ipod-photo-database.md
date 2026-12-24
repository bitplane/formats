---
id: ipod-photo-database
name: "iPod Photo Database"
also_known_as: ["PhotosDB", "ArtworkDB", "Photo Database"]
kinds: ["raster image"]
extensions: []
mime_types: []
platforms: ["iPod"]
developers: ["Apple"]
first_released: "unknown"
date_basis: "no source for the year read"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples"]
---

# iPod Photo Database

An iPod keeps its photos and album covers as small pictures without any header, many in one file, see [IThmb](../i/ithmb.md). This database says where each picture starts, how large it is and in which layout. The photos have the file `Photos/Photo Database`; a sister file called ArtworkDB does the same for the covers.

## How to recognise it

Both files start with the four letters `mhfd` and have no ending.

## Versions and variants

The Photo Database and ArtworkDB have the same records. In the Photo Database the records also hold albums, dates and the path of the original photo; in ArtworkDB a record names the song it belongs to.

## What opens it

| Program | What it does |
|---|---|
| [libgpod](https://github.com/neuschaefer/libgpod) | C library for iPods, from the gtkpod project; reads and writes both files and the pictures |
| [iOpenPod](https://github.com/TheRealSavi/iOpenPod) | program to manage iPods; reads and writes both files |
| [iTunesDB-Parser](https://github.com/raleighlittles/iTunesDB-Parser) | writes the list of photos as a table |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [libgpod: `db-itunes-parser.h`](https://github.com/neuschaefer/libgpod/blob/0dda196286f5e42be89f0b870abd9278213989a5/src/db-itunes-parser.h), the records from `mhfd` on
- iOpenPod's notes on the [Photo Database](https://github.com/TheRealSavi/iOpenPod/blob/a03fa8d44f1d90c7281723aa54321c08608937fe/docs/research/photosdb-format.md) and [ArtworkDB](https://github.com/TheRealSavi/iOpenPod/blob/a03fa8d44f1d90c7281723aa54321c08608937fe/docs/research/artworkdb-format.md)
- [iTunesDB-Parser: `photo_database_constants.rs`](https://github.com/raleighlittles/iTunesDB-Parser/blob/cb61db9e3dad49f6e13dc445b6ffbd2b9a9dc6ad/parser/src/constants/photo_database_constants.rs) and [`photo_type_parser.rs`](https://github.com/raleighlittles/iTunesDB-Parser/blob/cb61db9e3dad49f6e13dc445b6ffbd2b9a9dc6ad/parser/src/parsers/photo_type_parser.rs)

## Samples

None recorded yet.

## Original software

Apple iTunes writes the files on the iPod.

## Related formats

- [IThmb](../i/ithmb.md): the files with the pictures

## Technical specification

Numbers have the low byte first. Signatures are read as four letters.

**Structure.** The file is a tree of records:

```
mhfd                     the whole file
  mhsd, type 1           images
    mhli
      mhii               one image
        mhod, type 5     the original photo
          mhni
            mhod, type 3 path of the file
        mhod, type 2     one small picture
          mhni
            mhod, type 3 path of the .ithmb file
  mhsd, type 2           albums
    mhla
      mhba               one album
        mhod, type 1     name
        mhia             one image in it
  mhsd, type 3           list of picture layouts
    mhlf
      mhif
```

**Start of each record**

| Offset | Bytes | Content |
|---|---|---|
| 0 | 4 | signature |
| 4 | 4 | length of the record's header |
| 8 | 4 | length with everything inside it; for the lists `mhli`, `mhla` and `mhlf` the number of entries |

The header length differs between versions, so a reader should use it to find the first inner record.

**`mhfd`:** number of `mhsd` records at offset 20, next free image number at 28. **`mhsd`:** its type at 12, 2 bytes.

**`mhii`, an image**

| Offset | Bytes | Content |
|---|---|---|
| 12 | 4 | number of `mhod` records inside |
| 16 | 4 | number of the image |
| 20 | 8 | number of the song, for covers |
| 32 | 4 | rating |
| 40 | 4 | date of the photo |
| 44 | 4 | date of digitising |
| 48 | 4 | size of the original file |

**`mhni`, where a picture lies**

| Offset | Bytes | Content |
|---|---|---|
| 12 | 4 | number of `mhod` records inside |
| 16 | 4 | number of the picture layout, such as 1019; see [IThmb](../i/ithmb.md) for a list |
| 20 | 4 | offset in the `.ithmb` file |
| 24 | 4 | size in bytes |
| 28 | 2 | empty space above, signed |
| 30 | 2 | empty space at the left, signed |
| 32 | 2 | height |
| 34 | 2 | width |

**`mhod`.** The type is at offset 12 (2 bytes). Types 2 and 5 contain an `mhni`. Types 1 and 3 contain text, whose own fields come straight after the header, usually 24 bytes long: length of the text (4 bytes), its coding (1 byte: 0 or 1 UTF-8, 2 UTF-16 with the low byte first), 7 bytes of unknown use, then the text. A path uses colons, as in `:Thumbs:F1017_1.ithmb`.

**`mhba`, an album:** number of `mhod` records at 12, number of images at 16, number of the album at 20, and its kind at 30: 1 for the list of all photos, 2 for a normal album (6 on the sixth and seventh iPod nano). After it come settings for the slide show. **`mhia`:** number of the image at 16. **`mhif`:** number of a picture layout at 16 and its size in bytes at 20.

## Open questions and notes

- The offset of a picture in its `.ithmb` file is read by libgpod and iOpenPod at byte 20 of `mhni`. iTunesDB-Parser takes the four bytes before it, which the other two read as the number of the layout.
- The readers do not agree what the dates count from. iOpenPod writes seconds since 1970, iTunesDB-Parser reads them as seconds since 1904.
- The value at offset 16 of `mhfd` has been seen as 1, 2 and 6. A comment in libgpod says that iTunes 7 deletes a database with the value 1.

## Sources

- [libgpod: `db-itunes-parser.h`](https://github.com/neuschaefer/libgpod/blob/0dda196286f5e42be89f0b870abd9278213989a5/src/db-itunes-parser.h)
- [Photo Database](https://github.com/TheRealSavi/iOpenPod/blob/a03fa8d44f1d90c7281723aa54321c08608937fe/docs/research/photosdb-format.md)
- [ArtworkDB](https://github.com/TheRealSavi/iOpenPod/blob/a03fa8d44f1d90c7281723aa54321c08608937fe/docs/research/artworkdb-format.md)
- [iTunesDB-Parser: `photo_database_constants.rs`](https://github.com/raleighlittles/iTunesDB-Parser/blob/cb61db9e3dad49f6e13dc445b6ffbd2b9a9dc6ad/parser/src/constants/photo_database_constants.rs)
- [`photo_type_parser.rs`](https://github.com/raleighlittles/iTunesDB-Parser/blob/cb61db9e3dad49f6e13dc445b6ffbd2b9a9dc6ad/parser/src/parsers/photo_type_parser.rs)
