---
id: pax-pick-ax
name: "PAX (Pick Ax)"
also_known_as: []
kinds: ["raster"]
extensions: ["pax"]
mime_types: []
platforms: ["Windows"]
developers: ["Smaller Animals Software"]
first_released: "~1999"
date_basis: "sourced"
registry_ids:
  just_solve: "PAX (Pick Ax)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["specification", "samples"]
---

# PAX (Pick Ax)

PAX (secure Pick Ax file) is an image file format developed by Smaller Animals Software. PAX files are encrypted, and require a password to view.

## How to recognise it

PAX files begin with the ASCII string "`PAX`".

## Versions and variants

No versions are recorded.

## What opens it

| Program | What it does |
|---|---|
| XnView | named in its format list, depth unknown |
| Pick Ax | reads and writes; the program the format belongs to |
| PNGCrushCS | reads, given the password; its notes say it was checked against Smaller Animals' own PAXIO.dll |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

If you know the password:
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [ImgSource](http://www.smalleranimals.com/isource.htm) (dead link, no archived copy found) (Windows binary library)
If not:
- [PAXCracker](http://www.sinfocol.org/2013/04/paxcracker-pick-ax-secure-image-browser-bruteforce-tool/)

## Documentation

- The maker published the format as a [spreadsheet](https://docs.google.com/spreadsheet/pub?key=0AsPxtQl3c55idHR3NjVhWlV6VVRpQ2xLOERpNmR4VWc&output=html). The link still opens, but the sheet came up empty here.
- [Smaller Animals Software](http://www.smalleranimals.com/)

## Samples

None recorded yet.

## Original software

- Pick Ax, Windows. It opened and saved JPG, BMP, TIFF, PNG, PCX, TGA and GIF as well as PAX ([archived page](https://web.archive.org/web/20130120054532/http://www.smalleranimals.com/pickaxe.htm)).

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PAX_(Pick_Ax)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PAX_(Pick_Ax)), CC0
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Pax`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Pax)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 315
- <https://web.archive.org/web/20130120054532/http://www.smalleranimals.com/pickaxe.htm>
