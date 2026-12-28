---
id: t-38-fax
name: "T.38 fax stream"
also_known_as: ["image/t38"]
kinds: ["fax or scanned page"]
extensions: ["t38"]
mime_types: ["image/t38"]
platforms: []
developers: ["ITU-T"]
first_released: "1998"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples"]
---

# T.38 fax stream

Fax pages on their way through the internet in real time. T.38 is an ITU-T rule for passing a fax call between two ordinary fax machines over a network. It is a stream and not a normal picture file, but it has the image type `image/t38`.

## How to recognise it

Not known. The registration lists the extension `.T38` and gives no fixed beginning. T.38 describes packets on a network and not a file.

## Versions and variants

The first text is from June 1998, and the one of April 2002 joined it with its amendments. The newest found is from November 2015. The 2002 text changed the coding of the packets, so both sides agree on a version number first.

## What opens it

| Program | What it does |
|---|---|
| [spandsp](https://github.com/freeswitch/spandsp), open source library by Steve Underwood | takes part in such calls; its test program `t38_decode` reads a recording of the network (pcap) and writes the fax as TIFF |

This comes from its source. No files have been opened to test it.

## Documentation

- [ITU-T T.38 (11/2015)](https://www.itu.int/rec/T-REC-T.38-201511-I/en), free to download; clause 7 and annex A have the packets
- [RFC 3362](https://www.rfc-editor.org/rfc/rfc3362.txt): the image type

## Samples

None found yet.

## Original software

None found yet.

## Related formats

- [CCITT Group 3](../c/ccitt-group-3.md): the coding of fax pages

## Technical specification

The rules are for "Group 3" fax machines. The two gateways between the telephone line and the network send each other packets, called IFP packets. They are written in ASN.1, a general language for data structures. A packet has a type and, for data, a list of fields.

| Type | Meaning |
|---|---|
| T30_INDICATOR | a signal was heard, such as a calling tone, or a modem starts its training at a certain speed |
| T30_DATA | data follows; the value names the modem and speed, from V.21 to V.34 |

Each field has a kind and up to 65,535 bytes:

| Kind | Contents |
|---|---|
| `hdlc-data` | part of a control message, or of a page sent with error correction |
| `hdlc-fcs-OK`, `hdlc-fcs-BAD` | the end of such a frame, with a right or wrong checksum; no bytes |
| `hdlc-sig-end`, and the two above with `-sig-end` | the signal ends |
| `t4-non-ecm-data` | part of a page sent without error correction |
| `t4-non-ecm-sig-end` | the last part of such a page |

The page itself is coded as on the telephone line, usually as [Group 3](../c/ccitt-group-3.md). Over TCP each packet has a small TPKT header. Over UDP it is put into a UDPTL packet with a running number and copies of earlier packets, or data to repair them, in case one is lost. RTP can be used instead.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://www.rfc-editor.org/rfc/rfc3362.txt> (the original Recommendation is of 06/98)
- <https://en.wikipedia.org/wiki/T.38>
- <https://www.itu.int/rec/T-REC-T.38-201511-I/en>
- spandsp, [`t38_decode.c`](https://github.com/freeswitch/spandsp/blob/51c5f417b1a9b9375a1b9c53ad7b78180de37611/tests/t38_decode.c) and [`t38_core.c`](https://github.com/freeswitch/spandsp/blob/51c5f417b1a9b9375a1b9c53ad7b78180de37611/src/t38_core.c)
