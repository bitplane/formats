---
id: cisco-ip-phone-image
name: "Cisco IP Phone image"
also_known_as: []
kinds: ["raster"]
extensions: ["cip"]
mime_types: []
platforms: []
developers: []
first_released: "~2001"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Cisco IP Phone image"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "PNGCrushCS only"
status: draft
needs: ["date", "versions", "samples"]
---

# Cisco IP Phone image

Cisco IP Phone image is an uncompressed raster image file format for bi-level and 4-tone grayscale images. It is a text format, based on [XML](https://fileformats.archiveteam.org/wiki/XML).

The file can contain additional data describing how to present the image on a Cisco IP Phone.

## How to recognise it

Files begin with a "`CiscoIPPhoneImage`" XML element.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | writes |
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: layout from: XnView's converter; one XML element with two-bit pixels in hexadecimal; own claims: written files checked with XnView |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: XnView's converter.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick) (format named "CIP"; write-only)
- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)
- [Cisco/IPPhone Perl module](http://search.cpan.org/~mrpalmer/Cisco-IPPhone-0.05/IPPhone.pm)

## Documentation

- Cisco Unified IP Phone Services Application Development Notes: [IPPS Developer Center](http://developer.cisco.com/web/ipps/home) → Documentation...
- [Developer notes for Release 3.3(2)](http://www.cisco.com/en/US/docs/voice_ip_comm/cuipph/all_models/xsi/8_0_1/xmlobjects.html#wp1033528) (old version)

- Notes: Cisco publishes the layout in its IP Phone Services development notes

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- counted as read by ImageMagick, which only writes it

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Cisco_IP_Phone_image), CC0
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/CiscoIp`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/CiscoIp)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 91
- <https://www.manualsdir.com/manuals/63300/cisco-ol-20949-01.html?page=27> ::
