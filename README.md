# Format encyclopedia

Read it at <https://bitplane.github.io/formats/>.

A page for every file format: what it is, how to recognise it, its versions, what opens it, where the
documents and samples are, and how it works inside. Image formats come first.

- [All formats](all-formats.md) lists every page, oldest first.
- Pages are in `formats/`, in folders by first letter. The file name is the format's permanent ID, and its
  address on the site: `formats/i/ilbm.md` is <https://bitplane.github.io/formats/ilbm/>.
- The block at the top of each page holds the facts scripts use. `needs` says what the page is still missing.
- `status: draft` means the page was put together from existing lists and nobody has checked it yet.
  `status: researched` means someone has looked for what was missing and read the sources they cite.

## Rules for pages

- Every fact has a source. If we don't know something, the page says so.
- Specs are in our own words, with links to the originals.
- Link to samples and old software; don't add the files here.
- After editing, run `python3 tools/check.py`. It checks the pages and rebuilds the index.

Text quoted from the [ArchiveTeam file formats wiki](https://fileformats.archiveteam.org/) is CC0.
