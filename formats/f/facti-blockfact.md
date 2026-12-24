---
id: facti-blockfact
name: "FACTI"
also_known_as: ["BlockFact image"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["facti"]
mime_types: ["image/vnd.blockfact.facti"]
platforms: []
developers: ["BlockFact"]
first_released: "2025"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "specification", "original software"]
---

# FACTI

A wrapper around a JPEG or PNG picture, with data for checking it against a record in a blockchain. The maker has registered the type and published a short description. It isn't enough to write a reader.

## How to recognise it

Both documents give the first bytes as `0xFA I1 01 00`. "I1" isn't a hexadecimal number, so the true second byte isn't known.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| 1.0 to 1.4, January 2025 | The description was changed several times within days | the maker's description |

## What opens it

The registration names two programs of the maker, the BlockFact Verification Tool and the BlockFact Creation Tool. No public program that reads these files was found.

## Documentation

- [BlockFact: FACTI specification](https://blockfact.io/specifications/facti.txt): the parts of a file, version 1.4.
- [Registration of `image/vnd.blockfact.facti`](https://www.iana.org/assignments/media-types/image/vnd.blockfact.facti): April 2025, with a list of parameters.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From the maker's description. No sizes and no byte order are given.

1. First bytes, see above
2. Parameters: version, and if wanted the method of encryption and whether data are compressed
3. Block of metadata: a length, then type of the picture, number of the blockchain record, checksum and encryption key; author, date, place, keywords and description if wanted. This block may be encrypted. The description also says that the metadata are usually kept in the blockchain and that the copy in the file is optional; the copy in the blockchain counts
4. The JPEG or PNG file

The registration gives `FACTI` as the file type on a Macintosh.

## Open questions and notes

- The registration calls five parameters of the media type required; the description needs only the version there and has the others inside the file.
- A search of public code for the name found only copies of the registration.

## Sources

- [BlockFact: FACTI specification](https://blockfact.io/specifications/facti.txt)
- [Registration of `image/vnd.blockfact.facti`](https://www.iana.org/assignments/media-types/image/vnd.blockfact.facti)
