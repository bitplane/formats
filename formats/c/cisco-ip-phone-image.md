---
id: cisco-ip-phone-image
name: "Cisco IP Phone image"
also_known_as: ["CIP"]
kinds: ["raster"]
extensions: ["cip"]
mime_types: []
platforms: ["Cisco IP phones", "Windows"]
developers: ["Cisco"]
first_released: "<=2001"
date_basis: "sourced limit: Cisco's converters in its developer kit are of 29 January 2001"
registry_ids:
  just_solve: "Cisco IP Phone image"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date"]
---

# Cisco IP Phone image

Small pictures for the screens of Cisco's office telephones. A picture is an XML text.

## How to recognise it

The text starts with the element `<CiscoIPPhoneImage>`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| CiscoIPPhoneImage | not found | Up to four shades of grey, with the pixels in the text | [Cisco manual](https://www.manualsdir.com/manuals/63300/cisco-ol-20949-01.html?page=27) |
| CiscoIPPhoneImageFile | not found | Names a [PNG](../p/png.md) file instead of holding the pixels; can be in colour | as above |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | writes |
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: layout from: XnView's converter; one XML element with two-bit pixels in hexadecimal; own claims: written files checked with XnView |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: XnView's converter.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)

## Documentation

- [Developer notes for Release 3.3(2)](http://www.cisco.com/en/US/docs/voice_ip_comm/cuipph/all_models/xsi/8_0_1/xmlobjects.html#wp1033528) (old version) (the site refuses automated readers; not checked)

- [Cisco: application development notes, page 27](https://www.manualsdir.com/manuals/63300/cisco-ol-20949-01.html?page=27)
- [Cisco IP Phone Services SDK 7.1(2)](https://archive.org/details/Cisco-IP-Phone-Services-SDK): the kit for makers of phone services. `CIPImage.java.txt` (2005) says how the pixels are packed: 2 bits for each by default and 8 at most, the first pixel in the lowest bits, white as 0 and black as all ones. Rows run on without filling up a byte

## Samples

- [`CIP.cip`](https://github.com/a-kaibu/mahou-cli/raw/edc217904567189d998fc7fbbabd8bf820491b34/testdata/read/CIP.cip) (299 bytes): 10 x 10 pixels
- [`sample.cip`](https://github.com/filestar/File-Type-Sample-Repository/raw/8e9a1105f3ab49539fd312b9d8bd1e04c6a35def/cip/sample.cip) (1,915 bytes): 72 x 48 pixels
- [`discoderbylogo.xml`](https://github.com/fu-telecom/fuconfig/raw/663a45da4a32b6a332ba7a72db0229ff44a06efa/tftproot/discoderbylogo.xml) (2,747 bytes): 90 x 56 pixels, from the set-up of a real telephone network

## Original software

- [Cisco IP Phone Services SDK 4.1(1) and 7.1(2)](https://archive.org/details/Cisco-IP-Phone-Services-SDK) (about 10 MB and 9 MB). By the readme in version 7.1(2), `Gif2Cip.exe` and `Cip2Gif.exe` turn GIF into this format and back, `Cip.8bi` lets Photoshop and Paint Shop Pro load and save `.cip` files, and `ImageViewer.exe` shows pictures

## Related formats

None recorded yet.

## Technical specification

From Cisco's manual and ImageMagick's source. The elements are `Title`, `LocationX`, `LocationY`, `Width`, `Height`, `Depth` and `Data`. `Depth` is 2, for four shades. `Data` has the pixels as hexadecimal digits, four pixels to a byte, with the first pixel in the lowest bits.

## Open questions and notes

- ImageMagick writes the format but does not read it.

## Sources

- Date: [Cisco's developer kit 7.1(2)](https://archive.org/details/Cisco-IP-Phone-Services-SDK), whose converters are of 29 January 2001
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Cisco_IP_Phone_image), CC0
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/CiscoIp`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/CiscoIp)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 91
- <https://www.manualsdir.com/manuals/63300/cisco-ol-20949-01.html?page=27> ::
- [Cisco IP Phone Services SDK](https://archive.org/details/Cisco-IP-Phone-Services-SDK): the readme of the tools and `CIPImage.java.txt` in version 7.1(2)
