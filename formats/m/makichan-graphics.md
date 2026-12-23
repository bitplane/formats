---
id: makichan-graphics
name: "MAKIchan Graphics"
also_known_as: []
kinds: ["raster"]
extensions: ["mag", "max", "mki"]
mime_types: []
platforms: ["Japanese PCs (PC-88, PC-98, X68000, MSX2)"]
developers: ["Woody-Rinn"]
first_released: "~1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "MAKIchan Graphics"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["makichan"]
opened_by: "open tool"
status: draft
needs: ["date", "versions"]
---

# MAKIchan Graphics

MAKIchan Graphics (also spelled Maki-chan) is a family of raster graphics formats that were used mainly in Japan. It may be associated with MSX computers. It's been accused of having an overly-complex compression scheme.

There appear to be three main subformats: MKI (or MAKI), MAG, and MAX. MAG is probably the most common. MAX is a slight variant of MAG, and uses a native MSX color model known as YJK.

It is also spelled MAGIchan, though that might be a typo.

## How to recognise it

MKI files begin with the ASCII signature "`MAKI01A `" or "`MAKI01B `".

MAG and MAX files begin with "`MAKI02  `".

Names other tools give it: `MAG v2 bitmap`, `Maki-chan v2 image`, `deark: makichan`, `MAGIchan graphics :mag:`, `image:Otemoto.MagFormat`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture |
| wuimg | decodes the picture |
| RECOIL | decodes the picture: versions 1A, 1B and 2 |
| GARbro | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView) (MAG format only)
- [IrfanView](http://www.irfanview.com/) (MAG format only)
- [XV Jumbo Patches](http://www.gregroelofs.com/greg_xv.html) (MAG/MKI) (need to manually enable MAG and MAKI support before compiling)
  - MAG/MKI support is from [xv310a-jp-extension-rev5.3.3.tar.gz](http://mirror.ancl.hawaii.edu/pub/FreeBSD/ports/local-distfiles/shige/xv/xv310a-jp-extension-rev5.3.3.tar.gz)
  - XV repositories that include this patch: <https://github.com/DavidGriffith/xv>, <https://github.com/edescourtis/xv>
- [mag2png](https://web.archive.org/web/20130926202300/<http://www1.linkclub.or.jp/~zhidao/zlab/computing/mag2png.html)> → [mag2png-1.01.tgz](https://web.archive.org/web/20130926202300/<http://www1.linkclub.or.jp/~zhidao/zlab/computing/lib/mag2png-1.01.tgz)> (from archive.org) (MAG format only)
- <http://cd.textfiles.com/fujitsufree/vol04/DATA/MAGLREX/> - Appears to have source code (C + assembly) for a MAG/MKI decoder
- [GV](http://www2h.biglobe.ne.jp/~tobita/gv/gv.htm) (old Windows binary; untested)
- [Xee](http://xee.c3.cx/) (Macintosh commercial software; untested)
- [Farbfeld Utilities](https://fileformats.archiveteam.org/wiki/Farbfeld_Utilities) (MKI format only)

## Documentation

- [MAG format specification](http://www.jisyo.com/viewer/faq/mag_tech.htm) (MAG format) (Japanese)
  - Also available as magbible.doc in the mag2png distribution (see below)
- [Maki-chan Graphics](http://mooncore.eu/bunny/txt/makichan.htm) (MAG format)
- [MAKI format specification](http://www.jisyo.com/viewer/faq/maki_tech.htm) (MKI format) (Japanese)

### More links

- [Forum discussion](http://newsgroup.xnview.com/viewtopic.php?f=35&t=23963)
- [Maki-chan discussion, links, samples](https://bitbucket.org/WAHa_06x36/xee/issues/309/add-support-to-the-japanese-maki-chan)

## Samples

- [Maki-chan discussion](https://bitbucket.org/WAHa_06x36/xee/issues/309/add-support-to-the-japanese-maki-chan) → MAG-MAX_samples.zip, MoreMAGfiles.zip
- <http://www.msxarchive.nl/pub/msx/graphics/mag/> (adult-oriented images)
- <http://www.ateliermw.com/cglib/ewakalst0001.html> (adult-oriented; NSFW thumbnails)
- [dexvert samples: makichan](https://sembiance.com/fileFormatSamples/image/makichan/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MAKIchan_Graphics), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 462
- [dexvert: `src/format/image/makichan.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/makichan.js)
- [recoil: `recoil.fu` line 10093](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10093)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 257
