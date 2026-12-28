---
id: corel-wavelet
name: "Corel Wavelet"
also_known_as: ["WI", "WVL"]
kinds: ["raster"]
extensions: ["wi", "wvl"]
mime_types: []
platforms: ["Windows"]
developers: ["Corel"]
first_released: "~1997"
date_basis: "estimate, with a sourced limit of >=1989"
registry_ids:
  just_solve: "Corel Wavelet"
  pronom: ["x-fmt/202"]
  wikidata: ["Q51917410"]
  loc: []
  dexvert: ["corelWavelet"]
opened_by: "closed program only"
status: researched
needs: ["date", "versions", "specification", "reverse engineering"]
---

# Corel Wavelet

Photos packed by the wavelet method, which makes them smaller by losing detail. CorelDRAW, Photo-Paint and Photo House could read and write them, and Corel used them in its collections of photos.

## How to recognise it

- `.wi`: the files start `57 49 04`
- `.wvl`, the older kind: `43 4F 52 57 41 56` (`CORWAV`)

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Corel Wavelet Compressed Bitmap | not given | [x-fmt/202](https://pronom.nationalarchives.gov.uk/x-fmt/202) |

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| wi2ppm (run by dexvert, wine) | another old program |

## Documentation

- [Corel: Wavelet Compressed Bitmap](https://product.corel.com/help/CorelDRAW/540229932/Main/EN/Documentation/CorelDRAW-Wavelet-Compressed-Bitmap-WI.html), what the programs support
- [PRONOM: x-fmt/202](https://pronom.nationalarchives.gov.uk/x-fmt/202)

### More links

- [CorelDraw Help WI documentation](http://product.corel.com/help/CorelDRAW/540223850/Main/EN/Documentation/wwhelp/wwhimpl/common/html/wwhelp.htm#href=CorelDRAW-Wavelet-Compressed-Bitmap-WI.html#3804722&single=true)
- [Problems opening .WI file in X3 and newer](https://community.coreldraw.com/talk/coreldraw_x3_and_older/f/coreldraw-graphics-suite-x3/5354/problems-opening-wi-file-extension)

## Samples

- [Sample WI file](https://archive.org/download/cg1000000disk01/CG1000000Disk01.iso/Photos%2FAfrica%2F16000.wi)
- [dexvert samples: corelWavelet](https://sembiance.com/fileFormatSamples/image/corelWavelet/)
- [624003.wi](https://archive.org/download/cd10_pgrm/CD10_PHOTOS.ISO/Photos%2FAnimals%2FBirds%2F624003.wi), one of 1,096 photos on a disc of [CorelDRAW 10](https://archive.org/details/cd10_pgrm)
- [Corel Print House Magic 4](https://archive.org/details/printhm4c02): 10,097 photos in the folder `PHOTOS` of the second disc
- No `.wvl` file was found on these discs

## Original software

- CorelDRAW and Photo-Paint for Windows, which read and write the format. The disc of photos in [CorelDRAW 10](https://archive.org/details/cd10_pgrm) has 1,096 `.wi` files
- [Corel Print House Magic 4](https://archive.org/details/printhm4c02) (1999) for Windows, with photos in this format

None of them was opened for this page.

## Related formats

- [JPEG 2000](../j/jpeg-2000-codestream.md): also packs with wavelets

## Technical specification

Not published. Corel's help says a picture is grey with 8 bits or colour with 24 bits, and has from 16 to 2,048 pixels on a side.

## Open questions and notes

- Corel says that only the 32-bit versions of its programs can use the format.

## Sources

- Date: <https://en.wikipedia.org/wiki/CorelDRAW>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Corel_Wavelet), CC0
- [dexvert: `src/format/image/corelWavelet.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/corelWavelet.js)
- <https://pronom.nationalarchives.gov.uk/x-fmt/202>
- <https://product.corel.com/help/CorelDRAW/540229932/Main/EN/Documentation/CorelDRAW-Wavelet-Compressed-Bitmap-WI.html>
- [TrID definitions](https://mark0.net/soft-trid-e.html)
- File lists of the discs of [CorelDRAW 10](https://archive.org/details/cd10_pgrm) and [Print House Magic 4](https://archive.org/details/printhm4c02)
