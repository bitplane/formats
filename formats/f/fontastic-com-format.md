---
id: fontastic-com-format
name: "Fontastic COM format"
also_known_as: []
kinds: ["text or character art"]
extensions: ["com"]
mime_types: []
platforms: ["DOS"]
developers: []
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: "Fontastic COM format"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["fontasticCOM"]
opened_by: "nothing found"
status: draft
needs: ["versions", "specification", "reverse engineering"]
---

# Fontastic COM format

Fontastic is a character graphics screen editor for DOS, specializing in font-related features. It was developed by Ray Carson and RC Software.

One of the formats it can save to is its ".COM" format. It is in the form of a [COM](https://fileformats.archiveteam.org/wiki/DOS_executable_(.com)) file which, when executed, prints the ([ANSI Art](../a/ansi-art.md)-like) graphics to the screen.

## How to recognise it

The first 272 bytes of a COM file might always be the same. The first 16 are:

 e8 6b 00 e8 59 00 e8 47 00 a1 d1 01 8e c0 bf 00

An ASCII signature starting with "` Ray Carson`" appears at offset 217.

The file might always be 4273 bytes in size.

Names other tools give it: `16bit DOS Fontastic screen loader Command`.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| dosEXEScreenshot (run by dexvert, dos) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Fontastic v1.00](http://cd.textfiles.com/pier03/018/font100.zip)
- [Fontastic v1.30](http://cd.textfiles.com/pier03/049/font130.zip)

## Documentation

None found yet.

## Samples

- The FONT-AD.COM file included with the software.
- [TRANSRC3.ZIP](http://cd.textfiles.com/smmodem/COMM/TRANSRC3.ZIP) → T*.COM
- [dexvert samples: fontasticCOM](https://sembiance.com/fileFormatSamples/image/fontasticCOM/)

## Original software

- Fontastic 1.00 and 1.30; DOS; shareware
- Where: no copy found by title on archive.org
- Best starting point available: a program that writes it

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- the archive.org hits are for Altsys FONTastic, a Macintosh font editor

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Fontastic_COM_format>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Fontastic_COM_format), CC0
- [dexvert: `src/format/image/fontasticCOM.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/fontasticCOM.js)
- data/p3/obtain/hits.json
