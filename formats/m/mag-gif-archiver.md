---
id: mag-gif-archiver
name: "MAG (GIF archiver)"
also_known_as: []
kinds: ["raster"]
extensions: ["mag", "gif"]
mime_types: []
platforms: []
developers: []
first_released: "1996"
date_basis: "sourced"
registry_ids:
  just_solve: "MAG (GIF archiver)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: draft
needs: ["versions", "specification", "samples", "reverse engineering"]
---

# MAG (GIF archiver)

MAG (Mark Archiver for GIF) is a compression/archiving utility, featuring a special way to compress [GIF](../g/gif.md) image files that usually improves the compression ratio. It was developed by Mark Gauthier, and distributed as shareware.

## How to recognise it

There's probably no simple way to distinguish a .MAG file from a standard ZIP file, just by its contents.

The intermediate files made by MAG v0.1 are observed to start with ASCII "`MAG000`".

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [MAG v0.1](http://cd.textfiles.com/nightowl/nopv20/029A/MAG02.ZIP) (DOS software)

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

- MAG 0.1; DOS; full program
- Where: no copy found by title on archive.org
- Best starting point available: a program that writes it

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Discussion

A .MAG archive uses standard [ZIP](https://fileformats.archiveteam.org/wiki/ZIP) format, except that any GIF files contained in it require special processing to decompress. After decompression, a GIF file will be functionally equivalent to the original, but not necessarily byte-for-byte identical.

If a GIF file is extracted from a .MAG archive by a standard unzip utility, the result will be a ".GIF" file that's not in GIF format. Instead, it will be in a non-compressed image format we might call "MAG intermediate format".

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/MAG_(GIF_archiver)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MAG_(GIF_archiver)), CC0
- data/p3/obtain/hits.json
