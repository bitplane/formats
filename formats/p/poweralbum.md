---
id: poweralbum
name: "PowerAlbum"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["alb"]
mime_types: []
platforms: ["Windows"]
developers: ["Power Up Software"]
first_released: "1992"
date_basis: "sourced"
registry_ids:
  just_solve: "PowerAlbum"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["specification", "reverse engineering"]
---

# PowerAlbum

PowerAlbum is an image file cataloguing application for Windows. It was developed by Power Up Software, Spinnaker, and/or SoftKey. It has an .alb album file format.

There's also PowerAlbum Multimedia (its successor?), which supports additional media types.

## How to recognise it

ALB files start with an ASCII identification string. The following strings are known:

```
PowerUp Album v1.00   Power Up! Copyright 1992.
PowerUp Album v1.02   Power Up! Copyright 1992.
PowerAlbum album v2.00
```

## Versions and variants

| Version in the file | Program |
|---|---|
| `PowerUp Album v1.00` | not known |
| `PowerUp Album v1.02` | not known |
| `PowerAlbum album v2.00` | PowerAlbum Multimedia |

From the ArchiveTeam wiki. TrID also lists a "PowerAlbum document" with the extension `.pwr`, which is a Microsoft compound file.

## What opens it

No open reader for the full picture was found.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- PowerAlbum 1.03: <https://discmaster.textfiles.com/browse/15395/NSS_Collection.iso/3-242%20power%20album%2094%20ver%20103%20(/1.imz/1.IMA> (for Windows 3.x)
- PowerAlbum Multimedia 2.00: [Multimedia Organizer](https://archive.org/details/MMSAMPLE) ...

## Documentation

- [Calendar Creator Plus manual](https://archive.org/details/calendarcreatorp00spin) (1993): an appendix is about PowerAlbum
- [Clipart User's Guide](https://archive.org/details/clipartusersguid00soft) (SoftKey, 1994): has a chapter on using PowerAlbum

Both books are only for lending. They tell how to use the program, not how the file is built.

## Samples

- [CALCREP4.ZIP](https://discmaster.textfiles.com/browse/30019/wbiz0350-0359/wbiz0354.tar/wbiz0354/CALCREP4.ZIP) → *.AL_ → ... (v1.00)
- [Softkey Key Photos](https://archive.org/details/softkey-key-photos) → KYPHOTOS.ALB (v1.02)
- [Multimedia Organizer](https://archive.org/details/MMSAMPLE) → *.ALB (v2.00)

## Original software

- [Multimedia Organizer](https://archive.org/details/MMSAMPLE) (SoftKey, 1995), an image of the disc: an installer of the program, with `PICTURES.ALB`, `SOUNDS.ALB`, `VIDEOS.ALB` and `BLANK.ALB`
- [Softkey Key Photos](https://archive.org/details/softkey-key-photos), an image of the disc: `KYPHOTOS.ALB` and an installer in the folder `PROGRAM`

Neither was opened for this page.

## Related formats

- [Picture Catalog](../p/picture-catalog.md): another Spinnaker picture catalogue

## Technical specification

What the ArchiveTeam wiki says:

### Discussion

The history of acquisitions, mergers, and name changes regarding Power Up, Spinnaker, SoftKey, The Learning Company, Mattel, etc., is difficult to follow. Different sources do not all seem to be consistent with each other, or with the timing and branding of PowerAlbum releases.

### Format details

More research is needed, but the ALB format appears to be fairly complex, as would be expected of a database format.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PowerAlbum>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PowerAlbum), CC0
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (PowerAlbum Album)
