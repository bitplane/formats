---
id: brother-pen-embroidery
name: "Brother PEN stitch data"
also_known_as: ["PEN"]
kinds: ["vector"]
extensions: ["pen"]
mime_types: []
platforms: ["Android"]
developers: ["Brother"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "documentation"]
---

# Brother PEN stitch data

The stitch data that Brother's Skitch PP1 embroidery machine takes over Bluetooth. Brother's phone app Artspira turns PES, PHC, PHX and DST files into it. It is normally sent and not saved, but some open tools keep it as a `.pen` file.

It was worked out by users from the Android app and by trying it on the machine.

## How to recognise it

There is no header, no signature and no version number. The length is a multiple of 4, and the last record has 5 in the lowest 3 bits of its first number.

## Versions and variants

None recorded. Whether Brother's own programs write `.pen` files with another layout is not known.

## What opens it

| Program | What it does |
|---|---|
| [sendpp1](https://github.com/BobbinHood/sendpp1) (Python) | turns what pyembroidery reads into PEN and sends it to the machine |
| [Skitcho](https://github.com/ryzze-in/skitcho) (Windows) | writes and sends it, and shows the pattern while it is sewn |
| [ZigZag](https://github.com/simpsoka/zigzag) and [BlazeStitch](https://github.com/LordTricker/BlazeStitch), made from it | embroidery editors that write it |
| [Skitch PP1 Studio](https://github.com/leomargontier/Skitch-PP1-Studio) | writes and sends it |

Some or most commits of ZigZag, BlazeStitch and Skitch PP1 Studio are marked as written with AI tools. Those of sendpp1 and Skitcho have no such marks.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [embroidery-ksy: Brother PEN](https://github.com/broideryfab/embroidery-ksy/blob/6e7c33ec64c71575284d012bc65e203f6a67ff7e/formats/brother_pen/README.md): description with a [Kaitai Struct file](https://github.com/broideryfab/embroidery-ksy/blob/6e7c33ec64c71575284d012bc65e203f6a67ff7e/formats/brother_pen/brother_pen.ksy)
- [Skitcho: `protocol.md`](https://github.com/ryzze-in/skitcho/blob/b5789f757b4f5719f4163a59cbb7c40de32159ab/docs/protocol.md): the stitch data and how it is sent
- [sendpp1: `pp1Writer.py`](https://github.com/BobbinHood/sendpp1/blob/f1b4699fbb56faf6793c9b67f799537ba27c348b/src/sendpp1/pyembroidery/pp1Writer.py): a short writer
- [brother-pp1-ble: notes](https://github.com/bradenriggins/brother-pp1-ble/blob/29248e8232716edf6a39505fe80f35e4928b9f10/notes/03-everything-we-know.md): what the Artspira app does. Its commits are marked as written with Claude, and it says the encoder has not been compared with a real transfer
- [Skitch PP1 Studio: `PROTOCOL.md`](https://github.com/leomargontier/Skitch-PP1-Studio/blob/f5f006658eb2fb2873dd9085450b4705a750a5d1/docs/PROTOCOL.md): also gives the ways of Artspira's own converter. Most of its commits are marked as written with an AI tool

All five agree on the record. The files and commits of the first three have no marks of AI tools. The first two say that they follow ZigZag, so they are not separate witnesses.

## Samples

- [embroidery-ksy: `samples`](https://github.com/broideryfab/embroidery-ksy/tree/6e7c33ec64c71575284d012bc65e203f6a67ff7e/formats/brother_pen/samples): made from another tool's test, not by Brother's software
- [Skitch PP1 Studio: test files](https://github.com/leomargontier/Skitch-PP1-Studio/tree/f5f006658eb2fb2873dd9085450b4705a750a5d1/app/test/fixtures)

## Original software

- [Design Database Transfer](https://support.brother.com/g/s/hf/pcapp_info/ddt/en/index.html?app=0), Brother's program for Windows 8.1 to 11, which shows these files and sends them to a machine. The page has a button for the installer; its address refuses automated readers

It was not opened for this page.

## Related formats

- [Brother / Embrid PES](../b/brother-embrid-pes.md), [Brother PHC embroidery](../b/brother-phc-embroidery.md): files that the app turns into PEN.
- Brother's "Pen Viewer" is said to use `.pen` as well. Whether that is the same format is not known.

## Technical specification

A run of 4-byte records, one for each needle position. Each record is two little-endian signed 16-bit numbers, first x, then y. The upper 13 bits are the place; the lowest 3 bits are flags.

Places are absolute, in 0.1 mm, counted from the middle, with y going down. The range is -4096 to 4095.

| Bits | Value | Meaning |
|---|---|---|
| lowest 3 of x | 0 | ordinary record |
| | 3 | last record of a thread colour; the machine stops for the next thread |
| | 5 | last record of the pattern |
| lowest 3 of y | bit 0 | feed: move without a stitch |
| | bit 1 | cut the thread |

A move with a cut has both y bits set. No colours are stored.

### Tie stitches

Writers add small stitches back and forth to hold the thread, before a cut and after a new start. These are ordinary records. The tools differ in how many they add and how long they are. All of them that say so cut the thread before a jump longer than about 5 mm.

### Sending

The data is announced with command 0x1200: the byte 0x03, the length in 32 bits and the 16-bit sum of all bytes. Then it is sent with command 0x1201 in parts of up to 500 bytes. Each part has its 32-bit place in front and the 8-bit sum of its bytes behind.

## Open questions and notes

- The other values of the flag bits are not known.
- The sources don't agree on what the places are counted from: the middle of the pattern (Skitch PP1 Studio) or of the hoop (brother-pp1-ble).

## Sources

- Date: no source
- [embroidery-ksy: Brother PEN](https://github.com/broideryfab/embroidery-ksy/blob/6e7c33ec64c71575284d012bc65e203f6a67ff7e/formats/brother_pen/README.md)
- [Kaitai Struct file](https://github.com/broideryfab/embroidery-ksy/blob/6e7c33ec64c71575284d012bc65e203f6a67ff7e/formats/brother_pen/brother_pen.ksy)
- [Skitcho: `protocol.md`](https://github.com/ryzze-in/skitcho/blob/b5789f757b4f5719f4163a59cbb7c40de32159ab/docs/protocol.md)
- [sendpp1: `pp1Writer.py`](https://github.com/BobbinHood/sendpp1/blob/f1b4699fbb56faf6793c9b67f799537ba27c348b/src/sendpp1/pyembroidery/pp1Writer.py)
- [brother-pp1-ble: notes](https://github.com/bradenriggins/brother-pp1-ble/blob/29248e8232716edf6a39505fe80f35e4928b9f10/notes/03-everything-we-know.md)
- [Skitch PP1 Studio: `PROTOCOL.md`](https://github.com/leomargontier/Skitch-PP1-Studio/blob/f5f006658eb2fb2873dd9085450b4705a750a5d1/docs/PROTOCOL.md)
