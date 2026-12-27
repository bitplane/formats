---
id: facti-blockfact
name: "FACTI"
also_known_as: ["BlockFact image"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["facti"]
mime_types: ["image/vnd.blockfact.facti"]
platforms: ["iOS", "Web"]
developers: ["BlockFact"]
first_released: "2025"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "specification"]
---

# FACTI

A wrapper around a JPEG or PNG picture, with data for checking it against a record in a blockchain. The maker has registered the type and published a short description. The source of its plug-in for WordPress shows how to get at the picture.

## How to recognise it

The file starts with `FA 49 01 00`, or with `FA 49 41 00`. The maker's plug-in for WordPress tests for both.

Both documents give the first bytes as `0xFA I1 01 00`. "I1" isn't a hexadecimal number; `49` is the letter I.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| 1.0 to 1.4, January 2025 | The description was changed several times within days | the maker's description |

## What opens it

| Program | What it does |
|---|---|
| [BlockFact Verified Images](https://wordpress.org/plugins/blockfact-verified-images/), version 1.0.2, a plug-in for WordPress by BlockFact Technologies | takes the picture and the metadata out of a file; open source (GPL). The reader is in [`blockfact.php`](https://plugins.svn.wordpress.org/blockfact-verified-images/trunk/blockfact.php) |
| [BlockFact for iPhone](https://apps.apple.com/app/id6746704688) by Knightfox App Design | makes these files, and opens them since version 1.7.1 |
| [The maker's web page for checks](https://blockfact.io/verify) | checks a picture |

The plug-in was read, not run. The registration names two more programs of the maker, the BlockFact Verification Tool and the BlockFact Creation Tool. They were not found under these names.

## Documentation

- [BlockFact: FACTI specification](https://blockfact.io/specifications/facti.txt): the parts of a file, version 1.4.
- [Registration of `image/vnd.blockfact.facti`](https://www.iana.org/assignments/media-types/image/vnd.blockfact.facti): April 2025, with a list of parameters.

## Samples

None recorded yet.

## Original software

- [BlockFact](https://apps.apple.com/app/id6746704688) for iPhone (iOS 15.1 or newer), by Knightfox App Design Limited, free. Its list of versions starts on 2 May 2026 with 1.0; the newest seen was 1.7.2 of December 2026

## Related formats

None known.

## Technical specification

From the maker's plug-in for WordPress:

| Offset | Size | Content |
|---|---|---|
| 0 | 4 | first bytes, see above |
| 4 | 4 | length of the metadata, big-endian |
| 8 | as given | metadata as JSON |
| after that | to the end | the JPEG or PNG file |

The maker's description has more parts, but no sizes and no byte order:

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
- [BlockFact Verified Images: `blockfact.php`](https://plugins.svn.wordpress.org/blockfact-verified-images/trunk/blockfact.php)
- [BlockFact in the App Store](https://apps.apple.com/app/id6746704688)
