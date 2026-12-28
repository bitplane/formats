---
id: moviesetter-animation
name: "MovieSetter animation"
also_known_as: ["MovieSetter project", "MovieSetter movie"]
kinds: ["animation"]
extensions: []
mime_types: []
platforms: ["Amiga"]
developers: ["Gold Disk"]
first_released: "1989"
date_basis: "sourced limit: the year of a review of the program"
registry_ids:
  just_solve: "MovieSetter"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["movieSetter"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# MovieSetter animation

Cartoons made with MovieSetter, a program by Gold Disk for the Amiga. A movie does not keep whole frames. It says which small drawing stands where in each frame, in front of a background picture, and when a sound plays.

## How to recognise it

The file begins with `xMovieSetter V1.0`: the letter `x` and then the title. ArchiveTeam's wiki says that others begin with `xSceneEditor`. The files have no fixed ending.

## Versions and variants

| Kind | What is different | Source |
|---|---|---|
| with separate files | the movie only names its backgrounds, sets and sounds, and they lie in files of their own | [XAnim](https://github.com/MaddTheSane/xanim/blob/61c384aed9349a6e4677f21f0d8862ae8cde70e9/xa_set.c) |
| in one file | a record `y` near the start, and the pictures and sounds stand inside the movie | as above |

## What opens it

| Program | What it does |
|---|---|
| [XAnim](https://github.com/MaddTheSane/xanim/blob/61c384aed9349a6e4677f21f0d8862ae8cde70e9/docs/Formats.doc) (Unix) | plays MovieSetter animations |
| [set2anim](https://aminet.net/gfx/conv/set2anim.readme) (Amiga) | turns a movie into an IFF ANIM file, with sound |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [XAnim: `xa_set.c`](https://github.com/MaddTheSane/xanim/blob/61c384aed9349a6e4677f21f0d8862ae8cde70e9/xa_set.c), source of a reader
- [Aminet: set2anim.readme](https://aminet.net/gfx/conv/set2anim.readme)
- [Just Solve the File Format Problem: MovieSetter](http://fileformats.archiveteam.org/wiki/MovieSetter)
- [Obligement: a review of MovieSetter from A-News, May 1989](http://obligement.free.fr/articles/moviesetter.php) (in French)

## Samples

- [Aminet: search for MovieSetter](https://aminet.net/search?query=moviesetter) lists movies by Eric Schwartz and others
- Aminet: [Fool](https://aminet.net/package/pix/anim/Fool), [Herman](https://aminet.net/package/pix/anim/herman) and [Plight of the Artist](https://aminet.net/package/pix/eric/Plight_Full), the last by Eric Schwartz
- [Eric Schwartz's disc](https://archive.org/details/cdrom-eric-schwartz-productions-archive) (October 1995): `MoviesetterIntro` in the folder `Animations/ES_Productions`

## Original software

Not found. archive.org, Aminet and the web archive's list of golddisk.com were searched, and one web search was made.

## Related formats

- [IFF ANIM](../i/iff-anim.md): keeps the changes between whole frames; set2anim writes it
- [IFF ILBM](../i/ilbm.md): the backgrounds

## Technical specification

From the source of XAnim, whose author worked with files and not with a manual. Numbers have the high byte first.

The file is a row of records without lengths. Each begins with a letter, and the letter tells how much follows.

| Letter | Bytes after it | Meaning |
|---|---|---|
| `x` | 32 | title and version |
| `w` | 2 | number of the last frame. There is one frame more than this |
| `y` | 0 | pictures and sounds stand inside this file |
| `a` | 288 | background: 256 bytes with disk and folder, 32 with the file name. With `y`, an IFF ILBM picture follows |
| `b` | 288 | set of drawings: names as above. With `y`, the set follows |
| `j` | 288 | sound: names as above. With `y`, an IFF 8SVX sound follows |
| `c` | 10 | begins a frame: 8 unknown bytes, then the number of the frame |
| `d` | 42 | begins a track: 32 bytes name, number of the set, x, y, an unknown number, the last frame of the series |
| `e` | 12 | puts down a drawing: its number in the set, x, y, depth, two numbers that XAnim does not use |
| `f` | 4 | background for this frame, or `FFFF` for none; then a number for an effect |
| `g` | 8 | moves the background, see below |
| `h` | 10 | sound event. The meaning is not known |
| `i` | 2 | time for a frame |
| `l` | 64 | palette: 32 colours of 2 bytes |
| `k` | 40 | not known |
| `v` | 26 | not known |
| `z` | 0 | end of the movie |

**Frames.** The first `e` after a `d` belongs to the frame of the last `c`, the next `e` to the frame after it, and so on. A drawing stands at the sum of three offsets: its own in the set, that of the `d` and that of the `e`. XAnim takes the drawings of a frame in the order of their depth, the greatest first.

**Backgrounds, sets.** They are counted from 0 in the order of their `a` or `b` records. When a movie has no background, XAnim uses a black one of 352 × 240.

**Moving background.** Record `g` has four signed numbers. If the last is 0 the background moves sideways, else up or down. The step for each frame is the first number if the third is 0, else the second. XAnim's author calls part of this a guess.

**Time.** XAnim takes one unit as 16 milliseconds, and 0 as 1. The time holds until the next `i`.

**Colours.** Two bytes for each colour, `0RGB`, 4 bits for each part.

**Sets.** A set looks like an IFF list, but differs in one place: `LIST`, then the number of drawings where IFF has a size, then a type of 4 bytes. `PROP` follows with its size and type and holds one chunk, `CMAP`, with colours of 2 bytes as above. Then there is a `FORM` for each drawing, counted from 1. It has two chunks:

- `FACE`: six numbers of 2 bytes: width, height, x, y, x offset, y offset. XAnim uses the first two and the last two to place the drawing.
- `BODY`: the pixels as in IFF ILBM, always with 5 bit planes. XAnim unpacks them in the way that the header of the last background gives, or as ByteRun1 if there was no background. Colour 0 lets the background through.

## Open questions and notes

- The readme of set2anim says that the format was not open and was worked out by its author, and that many movies have small errors that a reader must accept. XAnim also has a fix for one movie with wrong sizes in its IFF parts.
- What the records `h`, `k` and `v` mean was not found.

## Sources

- [TrID's definition list](https://mark0.net/soft-trid-deflist.html)
- [XAnim: `xa_set.c`](https://github.com/MaddTheSane/xanim/blob/61c384aed9349a6e4677f21f0d8862ae8cde70e9/xa_set.c)
- [Aminet: set2anim.readme](https://aminet.net/gfx/conv/set2anim.readme)
- [Just Solve the File Format Problem: MovieSetter](http://fileformats.archiveteam.org/wiki/MovieSetter)
- [Obligement: a review of MovieSetter from A-News, May 1989](http://obligement.free.fr/articles/moviesetter.php)
