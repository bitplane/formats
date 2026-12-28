---
id: panasonic-raw-rw2
name: "Panasonic RAW/RW2"
also_known_as: []
kinds: ["camera raw"]
extensions: ["raw", "rw2", "rwl"]
mime_types: []
platforms: []
developers: ["Panasonic, Leica"]
first_released: "<=2008"
date_basis: "sourced limit: Panasonic's codec of 30 October 2008 reads it; our estimate without a source: about 2004"
registry_ids:
  just_solve: "Panasonic RAW/RW2"
  pronom: ["fmt/662"]
  wikidata: []
  loc: []
  dexvert: ["panasonicRaw"]
opened_by: "library"
status: researched
needs: ["date"]
---

# Panasonic RAW/RW2

The raw files of Panasonic Lumix cameras and of some Leica cameras. Older ones end in `.raw`, newer ones in `.rw2`; Leica's end in `.rwl`.

## How to recognise it

Files begin with (hex) bytes `49 49 55 00`.

Names other tools give it: `Panasonic RAW image`, `Panasonic Raw`, `Leica RAW image`, `image/x-panasonic-rw2`, `deark: tiff (Panasonic RAW/RW2)`.

## Versions and variants

| Variant | Date | What changed | Source |
|---|---|---|---|
| `.raw` | not found | no preview in the oldest files | [libopenraw](https://libopenraw.pages.freedesktop.org/formats/rw2/) |
| `.rw2` | 2008 | full JPEG preview with Exif; Panasonic's Windows codec of 30 October 2008 lists the DMC-LX3, FX150, FZ28 and G1 | [Panasonic support](https://av.jpn.support.panasonic.com/support/global/cs/dsc/download/raw/index.html) |
| `.rwl` | not found | not seen to differ from `.rw2`; from Leica cameras | libopenraw |
| Format 8 | not found | newer coding of the sensor data, for the DC-GH6, DC-S5M2 and later | [LibRaw: `src/metadata/tiff.cpp`](https://github.com/LibRaw/LibRaw/blob/2dba47617082c23ac149d4840457c468f0f5e632/src/metadata/tiff.cpp#L212) |

PRONOM: [fmt/662](https://pronom.nationalarchives.gov.uk/fmt/662), Panasonic Raw.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads, with conditions |
| LibRaw | reads; has separate decoders for the older coding and for formats 6, 7 and 8; no writing |
| abydosconvert | decodes the picture |
| darktable_cli | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- Refer to [Cameras and Digital Image Sensors](https://fileformats.archiveteam.org/wiki/Cameras_and_Digital_Image_Sensors).

## Documentation

### More links

- [ExifTool: PanasonicRaw Tags](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/PanasonicRaw.html)
- [libopenraw: Panasonic RAW and RW2](https://libopenraw.pages.freedesktop.org/formats/rw2/)
- [Dissecting Panasonic RW2 files](http://thinkfat.blogspot.com/2009/02/dissecting-panasonic-rw2-files.html), on the lens correction data in the file

## Samples

- [Panasonic Lumix DMC-LX3 Review](http://www.photographyblog.com/reviews_panasonic_lumix_dmc_lx3_3.php) → RAW Format
- [Leica D-Lux 5 Titanium Review](http://www.photographyblog.com/reviews/leica_d_lux_5_titanium_review/sample_images/) → Sample RAW Images
- [RAW-Samples: Panasonic](http://www.rawsamples.ch/index.php/en/panasonic)
- [RAW-Samples: Leica](http://www.rawsamples.ch/index.php/en/leica)
- <http://digikam3rdparty.free.fr/TEST_IMAGES/RAW/HORIZONTAL/> (*.RAW, *.RW2)
- <http://digikam3rdparty.free.fr/TEST_IMAGES/RAW/VERTICAL/> (*.RAW)
- [dexvert samples: panasonicRaw](https://sembiance.com/fileFormatSamples/image/panasonicRaw/)

## Original software

None recorded yet.

## Related formats

- [TIFF](../t/tiff.md): same structure with a different signature

## Technical specification

Little-endian and built like TIFF, but the number after `II` is 0x55 in place of 42 and many tags are Panasonic's own. The main directory holds the sensor data and points to an Exif directory. The sensor data is compressed; libopenraw gives the colour filter layout as BGGR.

What the ArchiveTeam wiki says:

### Format

The format is [TIFF](../t/tiff.md)-like, but with a different file signature, and some different tag numbers.

The Leica version of it contains a [MakerNote](https://fileformats.archiveteam.org/wiki/MakerNote) that begins with `"LEICA" 0x00 0x00 0x00`.

## Open questions and notes

- The Pillow plugin [raw-pillow-opener](https://pypi.org/project/raw-pillow-opener/) is tied to [rawpy 0.16.0](https://pypi.org/project/rawpy/0.16.0/) from 2020, which has ready-made builds only for Python 3.6 to 3.9
- The Panasonic DMC-LC1, announced in 2004, is in LibRaw's camera list, but no source was found for which model wrote the first raw file.

## Sources

- Date, as a limit: [Panasonic support](https://av.jpn.support.panasonic.com/support/global/cs/dsc/download/raw/index.html)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Panasonic_RAW/RW2), CC0
- [libraw](https://github.com/LibRaw/LibRaw)
- [dexvert: `src/format/image/panasonicRaw.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/panasonicRaw.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 331
- <https://pillow.readthedocs.io/en/latest/handbook/third-party-plugins.html>
- <https://libopenraw.pages.freedesktop.org/formats/rw2/>
- [LibRaw: `src/decoders/pana8.cpp`](https://github.com/LibRaw/LibRaw/blob/2dba47617082c23ac149d4840457c468f0f5e632/src/decoders/pana8.cpp)
