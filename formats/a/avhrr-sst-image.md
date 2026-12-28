---
id: avhrr-sst-image
name: "AVHRR SST image"
also_known_as: ["SST"]
kinds: ["scientific or geospatial"]
extensions: ["sst"]
mime_types: []
platforms: []
developers: ["National Oceanic and Atmospheric Administration"]
first_released: "<=1998"
date_basis: "sourced limit: the manual of a program that reads and writes it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "samples", "original software", "reverse engineering"]
---

# AVHRR SST image

A picture made from AVHRR, an instrument on weather satellites. By its extension it shows the temperature of the sea's surface (sea surface temperature). The manual of Image Alchemy names the American agency NOAA as its maker, and IDIDAS, SSTMAP and IMGMAP as the software that uses it. So it is very probably a file of NOAA's CoastWatch programme.

## How to recognise it

The file starts `D5 C8 00 01 00 03 00 01` and eight zero bytes, in the 30 files TrID used. The extension is `.sst`.

Read as 16-bit numbers with the high byte first, these are the first eight words of the [CoastWatch IMGMAP](../c/coastwatch-imgmap.md) header: the letters N and H in the EBCDIC code (`D5 C8`, the satellite NOAA-12), 1 for an afternoon satellite, 3 for the kind of data (HRPT), 1 for the Mercator projection, and four corners that are empty. This is a conclusion from that format's description; no file was compared.

## Versions and variants

Image Alchemy knows two kinds, not compressed and "compressed type 1", with 8 or 11 bits per pixel. That fits the two kinds of [CoastWatch IMGMAP](../c/coastwatch-imgmap.md).

## What opens it

| Program | What it does |
|---|---|
| Image Alchemy (closed) | reads 8 and 11 bits per pixel, writes 11; keeps only the 8 highest bits and leaves out the drawings, says its manual |
| XnView (closed) | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Image Alchemy user's manual, version 1.11](https://archive.org/details/manualzilla-id-5894277), Handmade Software, 1998, pages 105 and 106: "AVHRR", what it reads and writes, without the layout

See [CoastWatch IMGMAP](../c/coastwatch-imgmap.md) for the header that fits.

## Samples

None recorded yet.

## Original software

See [CoastWatch IMGMAP](../c/coastwatch-imgmap.md), which links the old programs of NOAA with their source. NOAA used a similar format called SSTMAP before it, and the ending `.sst` may come from that; this is a guess.

[Image Alchemy 1.10](https://archive.org/details/alchemy.1.10.tar) (1997) for Linux can change pictures into this format and back, if it is like version 1.11. It was not opened for this page.

## Related formats

- [CoastWatch IMGMAP](../c/coastwatch-imgmap.md): probably the same format, or the one that followed it
- [AVHRR NOAA Level 1b](../a/avhrr-noaa-level-1b.md): the instrument's raw data

## Technical specification

Not written yet.

## Open questions and notes

- PNGCrushCS has an entry with this name that expects the letters `AVHR`. It gives no source, and TrID's files start differently, so it is not used here.

## Sources

- Date, as a limit, and makers: [Image Alchemy user's manual, version 1.11](https://archive.org/details/manualzilla-id-5894277), Handmade Software, 1998
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 23
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/AvhrrImage`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/AvhrrImage)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `AVHRR satellite bitmap`
- [CWF](https://cwcaribbean.aoml.noaa.gov/cwf.html): the header words
- [USGS Open-File Report 96-19](https://pubs.usgs.gov/of/1996/0019/report.pdf): SSTMAP
