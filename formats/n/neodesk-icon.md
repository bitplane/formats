---
id: neodesk-icon
name: "NeoDesk icon"
also_known_as: []
kinds: ["icon or cursor"]
extensions: ["nic"]
mime_types: []
platforms: ["Atari ST"]
developers: []
first_released: "~1988"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "NeoDesk icon"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["neoDeskIcon"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# NeoDesk icon

NeoDesk icon is an icon format associated with the NeoDesk graphical environment for the Atari ST family of computers, developed by Gribnif Software.

## How to recognise it

There are 3 versions NeoDesk icon files. Version 1 and 2 are uncompressed and have no signature or header. (Since the first icon often depicts a floppy drive which is oblong in its appearance, the top row, consisting of 32 bits, is often empty and thus consisting of zeros.)

Version 1 always have 9 icon, 232 bytes each, a total file size of exactly 2088 bytes.

Version 2 can have any number of icons, 244 bytes each. Thus the file size is a multiple of 244.

Version 3 begin with the ASCII signature "`.NIC`".

Names other tools give it: `NeoDesk icon`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture: marked "Yes" on its own list |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [abydos](http://snisurset.net/code/abydos/)

## Documentation

None found yet.

## Samples

- <http://cd.textfiles.com/geminiatari/FILES/NEODESK/>
- [dexvert samples: neoDeskIcon](https://sembiance.com/fileFormatSamples/image/neoDeskIcon/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/NeoDesk_icon), CC0
- [abydos' format list](http://snisurset.net/code/abydos/)
