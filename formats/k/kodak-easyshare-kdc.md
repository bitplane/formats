---
id: kodak-easyshare-kdc
name: "Kodak EasyShare raw (KDC)"
also_known_as: []
kinds: ["camera raw"]
extensions: ["kdc"]
mime_types: []
platforms: []
developers: ["Kodak"]
first_released: "2005"
date_basis: "sourced; the year of the P880, one of the first cameras known to use it"
registry_ids:
  just_solve: "Kodak"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["kodakKDC"]
opened_by: "library"
status: researched
needs: ["original software"]
---

# Kodak EasyShare raw (KDC)

The raw picture file of Kodak's later EasyShare cameras, such as the P880 of 2005 and the Z990. It has the same extension as the files of [Kodak's DC40, DC50 and DC120](../k/kodak-dc40-dc50-dc120.md), but the two have little in common.

## How to recognise it

A little-endian TIFF header, `49 49 2A 00`. TIFF tag 64772 in the sub-directory of the first directory tells it from other TIFF files (ArchiveTeam wiki).

Names other tools give it: `Kodak Digital Camera RAW image (EasyShare serie)`.

## Versions and variants

LibRaw lists these cameras of the series: P850, P880, Z980, Z981, Z990 and Z1015.

## What opens it

| Program | What it does |
|---|---|
| [LibRaw](https://www.libraw.org/) and programs built on it | reads the raw picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No Kodak document was found. [LibRaw's source](https://github.com/LibRaw/LibRaw/blob/2dba47617082c23ac149d4840457c468f0f5e632/src/metadata/tiff.cpp) shows where the picture is.

## Samples

- [Kodak EasyShare Z990 review](http://www.photographyblog.com/reviews/kodak_easyshare_z990_review/sample_images/), Photography Blog: raw sample images (link from the ArchiveTeam wiki)
- [dexvert samples: kodakKDC](https://sembiance.com/fileFormatSamples/image/kodakKDC/), which may be of either kind

## Original software

The cameras write the files themselves. This may be the program for the computer that belongs to them, but the item has no description and no list of files:

- [Kodak EasyShare](https://archive.org/details/kodak-easy-share_202603): disc image (578,622,576 bytes)

## Related formats

- [Kodak DC40/DC50/DC120](../k/kodak-dc40-dc50-dc120.md): an older format with the same extension
- [Kodak DCR](../k/kodak-dcr.md): the raw file of Kodak's professional cameras
- [TIFF](../t/tiff.md): the outer form

## Technical specification

From the ArchiveTeam wiki: a TIFF file in which the first directory has a JPEG picture. The raw picture is in its sub-directory and relies on Kodak's own tags. An ordinary TIFF viewer may show a full-size picture that has been packed with loss.

From LibRaw: tag 64772 leads to the raw data. Two of its fields, at 16 and 48, added together give the offset. The pixels are packed bits without compression.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia: Kodak EasyShare P880](https://en.wikipedia.org/wiki/Kodak_EasyShare_P880) (introduced on 2 August 2005)
- [ArchiveTeam wiki: Kodak](https://fileformats.archiveteam.org/wiki/Kodak), CC0
- [LibRaw: `tiff.cpp`](https://github.com/LibRaw/LibRaw/blob/2dba47617082c23ac149d4840457c468f0f5e632/src/metadata/tiff.cpp), [`identify.cpp`](https://github.com/LibRaw/LibRaw/blob/2dba47617082c23ac149d4840457c468f0f5e632/src/metadata/identify.cpp) and [`cameralist.cpp`](https://github.com/LibRaw/LibRaw/blob/2dba47617082c23ac149d4840457c468f0f5e632/src/tables/cameralist.cpp)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Kodak Digital Camera RAW image (EasyShare serie)`
