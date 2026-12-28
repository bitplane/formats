---
id: acdsee-photo-disc
name: "ACDSee photo disc (DDF, V11P)"
also_known_as: ["V11P"]
kinds: ["document, catalogue or container"]
extensions: ["ddf", "v11p"]
mime_types: []
platforms: ["Windows"]
developers: ["ACD Systems"]
first_released: "<=2002"
date_basis: "sourced limit: the year of version 5.0 of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "reverse engineering"]
---

# ACDSee photo disc (DDF, V11P)

A file of ACDSee, a picture viewer. It holds the thumbnails and information of a "Photo Disc", a disc with pictures that ACDSee remembers when it isn't in the drive.

## How to recognise it

Only the endings are known. `.ddf` comes from the maker's manual. `.v11p` comes from lists of file endings, not from the maker.

## Versions and variants

- **ACDSee 4.0 and 5.0** made a file of its own for each Photo Disc, with the ending `.ddf`.
- **ACDSee 6.0 and later** keep Photo Discs in the [database](../a/acdsee-thumbnail-database.md) of the program.
- Which version made `.v11p` isn't known.

## What opens it

| Program | What it does |
|---|---|
| ACDSee (Windows) | the program itself. Later versions, up to 17 at least, import `.ddf` files |

The program was not run for this page.

## Documentation

No description of the bytes was found.

- [ACDSee 7.0 User Guide](https://archive.org/details/manualzilla-id-5644677), "Importing Photo Discs"
- [ACDSee 17 User Guide](https://archive.org/details/acdsee-17), with the same words

## Samples

None recorded yet.

## Original software

- [ACDSee 4.0 PowerPack Suite](https://archive.org/details/acdsee-v-4.0-power-pack-suite) for Windows
- [ACDSee 7.0](https://archive.org/details/acdsee_20261212) for Windows, which can import `.ddf` files
- [ACDSee Photo Manager 2009](https://archive.org/details/acdseephotoedit08andmanager09) for Windows, from a disc sold with other programs. The package was not unpacked for this page, and whether this version writes `.v11p` isn't known.

## Related formats

- [ACDSee thumbnail database](../a/acdsee-thumbnail-database.md)
- [ACDSee Image](../a/acdsee-image.md)

## Technical specification

The bytes aren't described anywhere that was found.

## Open questions and notes

- Is it built like the older thumbnail database of the same program? The letters `v11p` may mean "version 11, photo disc".

## Sources

- Date: [Wikipedia: ACDSee](https://en.wikipedia.org/wiki/ACDSee), which has version 5.0 in 2002
- [ACDSee 7.0 User Guide](https://archive.org/details/manualzilla-id-5644677)
- [ACDSee 17 User Guide](https://archive.org/details/acdsee-17)
