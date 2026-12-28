---
id: gif
name: "GIF"
also_known_as: []
kinds: ["raster"]
extensions: ["gif"]
mime_types: ["image/gif"]
platforms: []
developers: ["Steve Wilhite", "CompuServe"]
first_released: "1987"
date_basis: "sourced"
registry_ids:
  just_solve: "GIF"
  pronom: ["fmt/3", "fmt/4"]
  wikidata: ["Q2192"]
  loc: ["fdd000133"]
  dexvert: ["gif"]
opened_by: "library"
status: researched
needs: []
---

# GIF

Graphics Interchange Format (GIF) was introduced by the [CompuServe](https://fileformats.archiveteam.org/wiki/CompuServe) online service in 1987, intended to provide a consistent and compact format for graphics to be downloaded on that service. Since the specifications were openly released, the format gained wide use in graphics software and on online services and bulletin board systems (BBSs), not just CompuServe; later it became a major Web graphic format. GIF's ability to have animation (unlike most still graphic formats) has caused it to gain some Internet notoriety and use in conjunction with "memes".

## How to recognise it

GIF files begin with ASCII characters "`GIF87a`" (version 87a), or "`GIF89a`" (version 89a).

Names other tools give it: `GIF image data`, `GIF animated bitmap`, `image/gif`, `CompuServe Graphics Interchange Format (GIF) (gif)`, `deark: gif`, `Compuserve GIF`, `GIF (with Length Prefix)`, `Mac PageMill's GIF bitmap (MacBinary)`, `Fractint saved bitmap`, `Fractint Continuous Potential Image`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 87a | June 1987 | several pictures in a file | specification |
| 89a | July 1990 | transparency, time between pictures, comments, extra data for programs | specification |

Wikipedia gives 1989 for 89a, but the specification itself is dated 31 July 1990. PRONOM: [fmt/3](https://pronom.nationalarchives.gov.uk/fmt/3) and [fmt/4](https://pronom.nationalarchives.gov.uk/fmt/4).

## What opens it

Almost every program that deals with pictures reads GIF. Some of them:

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

| Program | What it does |
|---|---|
| [GIFLIB](http://giflib.sourceforge.net/) (C) | specialist library: reads and writes |
| Pillow, ImageMagick, image-rs | read and write |
| Netpbm `giftopnm`, `pamtogif` | read and write |
| ffmpeg, GDAL, OpenImageIO, deark, wuimg | decode the picture |
| [gif.js](https://github.com/jnordberg/gif.js) (JavaScript) | only writes |
| [Microsoft GIF Animator](https://archive.org/download/MicrosoftGifAnimator/GIFAnimator.zip) (1996, Windows) | makes animations |
| [CompuShow 2000! 2.04a](http://cd.textfiles.com/simtel/stmsdos9709/disk1/DISC1/GRAPHICS/2SHOW204.ZIP) (DOS) | descendant of one of the first GIF viewers |
| [Animated GIF player](https://github.com/nategri/apple2/tree/200ede4020ec826ab40a7be79ca29e4dcccc5b0d/animation_2color) (Apple II) | converts and plays |
| XnView, Tom's Editor | listed by the ArchiveTeam wiki |

## Documentation

- GIF87a
  - [Text](http://www.w3.org/Graphics/GIF/spec-gif87.txt) (W3C)
  - [Text](http://web.archive.org/web/20100929230301/http://www.etsimo.uniovi.es/gifanim/gif87a.txt) (Stanford)
  - [Text](http://www.textfiles.com/programming/FORMATS/gif.txt) (textfiles.com)
- GIF89a
  - [Text](http://www.w3.org/Graphics/GIF/spec-gif89a.txt) (W3C)
  - [Text](http://www.textfiles.com/programming/FORMATS/gif89a.txt) (textfiles.com)
  - [HTML](http://odur.let.rug.nl/~kleiweg/gif/GIF89a.html) (rug.nl)
- [Netscape Looping Application Extension](http://www.vurdalakov.net/misc/gif/netscape-looping-application-extension)
- [GIF Application Extension: NETSCAPE2.0](http://odur.let.rug.nl/~kleiweg/gif/netscape.html) ([alternate link](http://web.archive.org/web/20130317195536/http://odur.let.rug.nl/~kleiweg/gif/netscape.html) from archive.org)

### More links

- [Graphics Interchange Format](https://en.wikipedia.org/wiki/Graphics_Interchange_Format)
- [What's in a GIF](http://www.matthewflickinger.com/lab/whatsinagif/)
- [Gifology: Understanding GIF Files & GIF Animation](http://www.theimage.com/animation/toc/toc.html)
- [All About GIF89a](http://web.archive.org/web/20100929231133/http://www.etsimo.uniovi.es/gifanim/gifabout.htm)
- [Archive format info, including GIF](http://apple2.org.za/gswv/a2zine/GS.WorldView/Resources/The.MacShrinkIt.Project/ARCHIVES.TXT)
- [GIF File Format Summary](https://www.fileformat.info/format/gif/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [Inside the GIF file format](http://www.infinitepartitions.com/cgi-bin/showarticle.cgi?article=art011)
- [GIF is Oxford Dictionary Word Of 2012](http://blog.oup.com/2012/11/oxford-dictionaries-usa-word-of-the-year-2012-gif/)
- [An honor for the creator of the GIF](http://bits.blogs.nytimes.com/2013/05/21/an-honor-for-the-creator-of-the-gif/)
- [This web comic](http://scarygoround.com/?date=20130822), part of a time-travel storyline, has a schoolgirl sleuth likening a time-looped version of 1960 at the other end of a wormhole to an animated GIF. (Not too much info about file formats here, but a neat comic!)
- [World War G (comic)](https://medium.com/matt-bors/8b90a02a4432)
- [The Story of GIF (video)](http://thestoryofgif.com/post/59659280472/if-youd-like-to-watch-the-16-minute-presentation)
- [Python script to generate GIFs from Star Wars based on input dialogue line](https://github.com/LindseyB/starwars-dot-gif)
- [Exhibiting .gifs: An Interview with curator Jason Eppink](http://blogs.loc.gov/digitalpreservation/2014/06/exhibiting-gifs-an-interview-with-curator-jason-eppink/)
- [Animated GIF Minimum Frame Delay Browser Compatibility Study](http://nullsleep.tumblr.com/post/16524517190/animated-gif-minimum-frame-delay-browser-compatibility)
- [‘JIF’ Is the Format. ‘GIF’ Is the Culture](https://medium.com/message/jif-is-the-format-gif-is-the-culture-af8673796c44)
- [How to post GIFs on Twitter](http://mashable.com/2014/06/19/twitter-gifs/)
- [What Twitter Isn’t Telling You About GIFs](http://blog.embed.ly/post/89265229166/what-twitter-isnt-telling-you-about-gifs)
- The WHATWG wiki [GIF page](http://wiki.whatwg.org/wiki/GIF) has a good summary, and includes direct links to the implementation source code of a few browsers.
- [An Algorithm to Extract Looping GIFs From Videos](http://zulko.github.io/blog/2015/02/01/extracting-perfectly-looping-gifs-from-videos-with-python-and-moviepy/)
- [Library of Congress Digital Preservation page on GIF](https://www.loc.gov/preservation/digital/formats/fdd/fdd000133.shtml)
- [High quality GIF with FFmpeg](http://blog.pkh.me/p/21-high-quality-gif-with-ffmpeg.html)
- [Are GIFs fine art? Ello and the Boulder Museum of Contemporary Art think so](http://theknow.denverpost.com/2017/05/11/gif-exhibit-boulder-museum-of-contemporary-art-ello-2017/143862/)
- [Graphic documenting format](https://github.com/corkami/pics/blob/669facbb0b6a977f959ae6473b8346e98cf23f53/binary/GIF.png)
- [The Fastest GIF Does Not Exist](https://www.biphelps.com/blog/The-Fastest-GIF-Does-Not-Exist)
- [GIF87A.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FGIF%2FGIF87A.TXT) and [GIF89A.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FGIF%2FGIF89A.TXT): CompuServe's texts for versions 87a and 89a, on the companion CD of the Encyclopedia of Graphics File Formats, 1996
- [GIFREAD.C](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FCODE%2FGIF%2FGIFREAD.C) and [GIFWRITE.C](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FCODE%2FGIF%2FGIFWRITE.C): code in C that reads and writes, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

- [GifCities: GeoCities animated GIF archive](http://gifcities.org/)
- <http://whatis.rest7.com/how-to-open-gif-file>
- [dexvert samples: gif](https://sembiance.com/fileFormatSamples/image/gif/)
- [MARBLES.GIF](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FGIF%2FMARBLES.GIF), [WFPC01.GIF](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FGIF%2FWFPC01.GIF), on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Original software

None recorded yet.

## Related formats

- [CompuServe RLE](../c/compuserve-rle.md) - predecessor
- [FRA (Fractint)](../f/fra-fractint.md)
- [GIFBLAST](../g/gifblast.md)
- [GIFEXE](../g/gifexe.md)
- [Gifpress](../g/gifpress.md)
- [Gifshuffle](https://fileformats.archiveteam.org/wiki/Gifshuffle)
- [GIFV](https://fileformats.archiveteam.org/wiki/GIFV)
- [Jeff's Image Format](../j/jeff-s-image-format.md)
- [LZW](https://fileformats.archiveteam.org/wiki/LZW)
- [MAG (GIF archiver)](../m/mag-gif-archiver.md)
- [NETPIC (Jim Tucker)](../n/netpic.md)
- [Title-Maker](../t/title-maker.md)

## Technical specification

### The layout in short

From the [GIF89a specification](https://www.w3.org/Graphics/GIF/spec-gif89a.txt). Numbers are little-endian. After the 6 bytes of the signature comes the screen descriptor:

| Byte | Size | Meaning |
|---|---|---|
| 6 | 2 | width of the whole picture |
| 8 | 2 | height |
| 10 | 1 | bit 7: a global palette follows; bits 6-4: bits per colour of the original, minus 1; bit 3: palette is sorted; bits 2-0: size of the palette, 2 to the power of (value + 1) colours |
| 11 | 1 | number of the background colour |
| 12 | 1 | shape of a pixel: width / height = (value + 15) / 64; 0 if not given |

A palette has 3 bytes for each colour: red, green, blue. Then come blocks, each with a first byte that names its kind:

- `2C`, a picture: left, top, width and height (2 bytes each), and a byte with bit 7 for a palette of its own, bit 6 for interlaced rows, bit 5 for a sorted palette and bits 2-0 for the palette's size as above. The palette follows if there is one, then one byte with the LZW code size, then the packed pixels in sub-blocks.
- `21`, an extension: one byte for its type (see below), then sub-blocks.
- `3B`, the end of the file.

A sub-block is a byte with its length (1 to 255) and that many bytes. A sub-block of length 0 ends the row of sub-blocks.

The **graphic control extension** (`21 F9 04`) belongs to the next picture: a byte with bits 4-2 for what happens to the picture before the next one is drawn (0 not given, 1 leave it, 2 clear to the background, 3 put back what was there), bit 1 to wait for the user and bit 0 for a clear colour; the time to wait in hundredths of a second (2 bytes); the number of the clear colour; and a 0.

**LZW.** The sub-blocks are joined to one stream of bits, taken from the lowest bit of each byte up. With code size *n*:

- Codes below 2^*n* are colour numbers. 2^*n* clears the table, 2^*n* + 1 is the end, and the first free code is 2^*n* + 2. Pictures with two colours use *n* = 2.
- Codes start with *n* + 1 bits. As soon as the reader has filled the last entry that fits into the present width, the next code has one bit more, up to 12 bits.
- The table is full at code 4095. The width then stays at 12 bits and nothing is added until a clear code comes; that needn't be at once.
- After a clear code, the first code is a plain colour and adds nothing to the table.

**Interlaced** rows come in four passes: every 8th row from row 0, every 8th from row 4, every 4th from row 2, and every 2nd from row 1.

What the ArchiveTeam wiki says:

### Patents

In 1994, it became widely known that the format was encumbered by the use of the patent-protected [LZW](https://fileformats.archiveteam.org/wiki/LZW) compression technology, for which its owner, Unisys, was demanding licencing terms and royalties for certain sorts of uses. This made GIF a less-than-free format, spurring a desire on the part of some people for an unencumbered format, which led to the creation of the [PNG](../p/png.md) format. However, it took several years for PNG to get widespread support in software, and in the meantime the World Wide Web experienced meteoric growth with GIF still used as the primary graphics format (alongside [JPEG](../j/jpeg.md)), though eventually PNG did become widespread on the Web as well.  The patent in question expired in the US in 2003, and in other countries in 2004, so it is no longer an issue.

Another attempt at a patent-free format to replace GIF, [Jeff's Image Format](../j/jeff-s-image-format.md) (JIF), never caught on.

### Pronunciation

There is much debate over whether to pronounce "GIF" with a hard or a soft G. The creators of the format at CompuServe pronounced GIF as "jif" with a soft "G" /ˈdʒɪf/ as in "gin". Steve Wilhite, the engineering lead at CompuServe, said that the intended pronunciation deliberately echoes the American peanut butter brand, [Jif](https://en.wikipedia.org/wiki/Jif_(peanut_butter)), and CompuServe employees would often say "Choosy developers choose GIF", spoofing this brand's television commercials. (source: <http://www.olsenhome.com/gif/> GIF Pronunciation Page) In addition, a sample GIF that was bundled with software released by CompuServe in 1989 contains metadata that includes the following line: "Oh, incidentally, it's pronounced 'JIF'". The original image and metadata can be viewed on a Unix-like operating system with the following command: 

    $ curl <http://www.olsenhome.com/gif/BOB_89A.GIF> | strings | grep JIF
      % Total    % Received % Xferd  Average Speed   Time    Time     Time  Current
                                     Dload  Upload   Total   Spent    Left  Speed
    100 37062  100 37062    0     0   158k      0 --:--:-- --:--:-- --:--:--  196k
    |s,Oh, incidentally, it'spronounced "JIF"

Both pronunciations are acceptable to the Oxford American Dictionaries, which named it the word of the year (source: [GIF (as a verb) is dictionary’s word of the year](http://www.poynter.org/latest-news/mediawire/195430/gif-as-a-verb-is-dictionarys-word-of-the-year/)) in 2012, in its supposed usage as a verb (which they don't seem to actually use in a sentence anywhere in their announcement). 

Some hard-G proponents say that the hard "g" is proper due to it standing for "graphics", which has a hard "g", but others cite the normal English pattern of pronouncing "g" soft when followed by an "i" (though, like most English spelling and pronunciation rules, it has exceptions like "gift"). 

In 2013, Wilhite again reaffirmed the soft-G pronunciation (source: [Even GIF Creator Can't Settle The Debate On The Pronunciation Of 'GIF'](http://www.huffingtonpost.com/2013/05/22/gif-pronunciation_n_3319345.html)), but there are some that still refuse to accept it (source: <http://gizmodo.com/the-creator-of-the-gif-says-its-pronounced-jif-he-is-509179289> Creator of GIF is wrong).

### Animated GIF

Unlike most other graphic formats, GIF supports multiple-frame animated graphics in addition to single-image graphics. These animated GIFs are often used on web pages, sometimes for good reasons, sometimes as a poor man's video format, and all too often (especially during the early wave of Web popularity) to animate clip art and other images that would be better left motionless. In the 2010s, the use of animated GIFs for spreading Internet memes had a sudden and intense burst of popularity, and could sometimes be used in a very artistic manner.

The GIF features used for animation seem to have been intended for slideshows, and not for the type of animation they came to be used for. In fact, the specification clearly states that "[GIF] is not intended as a platform for animation." The only missing element – a loop count – was supplied by Netscape's looping extension (see below).

In the popular vernacular these days, "GIF" seems synonymous with "animated GIF", even though the format has a long history of use in static (non-animated) graphics. Much (though not all) use of static GIFs has shifted to PNG and other formats, leaving GIF in the niche of animated graphics.

In response to the popularity of animated GIFs, as well as the fact that this is actually not a very efficient format for storage and transmission of animations (each frame must be included as a complete image, without the economies of compression used in animation formats that store only the changes between one frame and the next), some social-networking and image-hosting services have begun converting animated GIFs uploaded by users to other formats for display. For instance, Imgur uses its own [GIFV](https://fileformats.archiveteam.org/wiki/GIFV) format, which is actually an [MP4](https://fileformats.archiveteam.org/wiki/MP4) video encapsulated as an element in an [HTML](https://fileformats.archiveteam.org/wiki/HTML) 5 document, which is served with a .gifv extension. The result is that popular use of the term "GIF" now often refers to things that are not actually in that format; it seems to have taken on the meaning of "brief, small, silent animated sequence usually found on web pages or in social media feeds", without regard to their actual file format, so you have the peculiar situation where a static graphic in GIF format is not a "GIF" but a short, silent MP4 video is one. Language evolution is peculiar.

A GIF can, apparently, also be a [deadly weapon](https://twitter.com/bradheath/status/843930687455551488).

### Versions

#### Version 87a

The original version, released 1987-06-15. As a reference point, it supports:
- Multiple images in a single file
- Interlaced images
- Background colors
- Extensions, but each extension would have to be approved by CompuServe in order to avoid conflicts

#### Version 89a

Released 1990-07-31. Adds support for:
- Binary transparency
- Animation, though there is no way to indicate whether the animation should loop
- Application extensions that don't require central coordination
- Comment extensions
- Plain Text extensions (an obsolete feature)

#### Other versions

There are no other official GIF version numbers.

[Jeff's Image Format](../j/jeff-s-image-format.md) is a GIF-like format identified by JIF99a. The [file command](https://fileformats.archiveteam.org/wiki/file_command)'s database suggests that GIF-like formats identified by GIF94z ("ZIF") and FGF95a ("FGF") were experimented with.

### Format details

A GIF file consists of a header, followed by a sequence of tagged blocks of various types. The header consists of a signature, a screen descriptor, and optionally a global color table.

#### Color format

GIF images are always paletted. The number of colors in a palette can be any power of 2 from 2 to 256.

If a GIF file contains multiple images, each may have its own palette. This makes it possible for animated GIFs to construct frames that exceed the usual limit of 256 colors (source: [True-Color GIF Example](http://phil.ipal.org/tc.html)). This technique is inefficient, and may result in very large files.

#### Extensions

Block type 0x21 is an extension. Each extension has a byte indicating its type.

Type 0xff is an application extension, which allows developers to define their own extensions. An application extension's specific type is given by an application identifier consisting of exactly 8 ASCII characters, plus a three-byte authentication code. Some extensions combine these two IDs to make an 11-byte ID, while others use the authentication code for some other purpose.

Known extensions:

| Type | App ID & auth code | Description |  |
|---|---|---|---|
| `0x01` |  | Plain text [GIF89A] |  |
| `0xce` |  | Frame name. Used by Gifsicle<https://www.lcdf.org/gifsicle/>. Seems to have the same format as a comment extension. |  |
| `0xf9` |  | Graphic control [GIF89A] |  |
| `0xfe` |  | Comment [GIF89A] |  |
| `0xff` |  | Application extension [GIF89A] |  |
| `0xff` | `"NETSCAPE2.0"` | If the first byte of application data has value 0x01, this is a looping extension used in animated GIFs. It indicates the number of times to repeat the animation. |  If the first byte is not 0x01, the extension is probably of no interest, but apparently at least one such extension was defined (0x02 = Netscape Buffering Extension (source: [Netscape Buffering Application Extension](http://www.vurdalakov.net/misc/gif/netscape-buffering-application-extension))). |
| `0xff` | `"ANIMEXTS1.0"` | Same as "NETSCAPE2.0" looping extension (?). |  |
| `0xff` | `"ICCRGBG1012"` | Stores an [ICC profile](https://fileformats.archiveteam.org/wiki/ICC_profile). |  |
| `0xff` | `"XMP DataXMP"` | Stores [XMP](https://fileformats.archiveteam.org/wiki/XMP) metadata. |  |
| `0xff` | `"ImageMagick"`, `"MGK8BIM0000"`, `"MGKIPTC0000"` | Used by [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick). |  |
| `0xff` | `"fractint"` | Used by the DOS program Fractint to save additional data (fractal parameters). The only documentation about this may be the source code (source: [Fractint source code: encoder.c](http://fractint.net/fractsvn/trunk/fractint/common/encoder.c)). See also [FRA](../f/fra-fractint.md). |  |
| `0xff` | `"MathType"` | Used by MathType. (source: [MathType 5 SDK: Extracting Baseline Info from a GIF File](http://www.inr.ac.ru/~blackbox/MathType/SDK/docs/baseline_gif.htm)) |  |
| `0xff` | `"MIDICTRL"`, `"MIDISONG"`, `"PCM-CTRL"`, `"PCM-FRMT"`, `"PCM-DATA"` | MMGIF Multimedia Extensions. (source: [MMGIF website](http://www.midiox.com/mmgif.htm), [extensions spec.](http://www.midiox.com/txt/mmginf.txt)) |  |
| `0xff` | `"GIFLITE    "` | GIFLITE<https://archive.org/details/msdos_festival_GIFLT210> header |  |
| `0xff` | `"PIANYGIF"` | Apparently associated with Ulead GIF Animator. |  |
| `0xff` | `"GIFCONnb1.0"` | GIF Construction Set "block names"(?) extension (source: Used by, e.g., [v1.0L for Win3.1](http://cd.textfiles.com/cream20/image/gifcon1l.zip).) |  |

### File conversions

- [gfycat: Convert GIFs to HTML 5 video](http://gfycat.com/)
- [Custom lenticular-printed cards from animated GIFs](http://www.kickstarter.com/projects/sha/gifpop-custom-gif-cards-for-everyone)

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/GIF>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GIF), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 1166
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [gdal: `doc/source/drivers`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers)
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [oiio](https://github.com/AcademySoftwareFoundation/OpenImageIO)
- [dexvert: `src/format/image/gif.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/gif.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 95
- [Wikipedia: GIF](https://en.wikipedia.org/wiki/GIF)
- [GIF87a specification](http://www.martinreddy.net/gfx/2d/GIF87a.txt)
- [GIF89a specification](https://www.w3.org/Graphics/GIF/spec-gif89a.txt)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
