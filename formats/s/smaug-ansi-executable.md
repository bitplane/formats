---
id: smaug-ansi-executable
name: "SMAUG ANSI Executable"
also_known_as: []
kinds: ["text or character art"]
extensions: ["com"]
mime_types: []
platforms: ["DOS"]
developers: []
first_released: "1996"
date_basis: "sourced"
registry_ids:
  just_solve: "SMAUG ANSI Executable"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: draft
needs: ["versions", "specification", "samples", "reverse engineering"]
---

# SMAUG ANSI Executable

sMAUG ANSI Executable (stylized as "sMAUG ANSi^eXeCUTABLe"), or ANSI2COM, is a DOS utility that converts an [ANSI Art](../a/ansi-art.md) file to a [COM](https://fileformats.archiveteam.org/wiki/DOS_executable_(.com)) file that, when executed, displays the image. It was developed by a group named sMAUG.

## How to recognise it

The ASCII signature "`sMAUG!`" appears at offset 2 of a generated COM file, but as that is the name of the organization, not the format, it might not be unique to this format.

For v1.0 at least, the first 500+ bytes always seem to be the same. The substring "`ANSi^eXECuTABLe`" appears at offset 403, for example.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [sMAUG ANSi^eXeCUTABLe v1.0](https://www.sac.sk/download/utiltext/smg-anse.zip)

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

- sMAUG ANSi^eXeCUTABLe 1.0; DOS; full program
- Best starting point available: a program that writes it

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/SMAUG_ANSI_Executable>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/SMAUG_ANSI_Executable), CC0
