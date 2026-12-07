import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import styles from "./article.module.css";

const TITLE = "Cracked Glass Pipe? Read This Before You Light It Again";
const CANONICAL = "https://mohawkmedicine.com/resources/how-to-fix-a-cracked-glass-pipe";
const DESCRIPTION = "A cracked glass pipe is one of the most common bad-news moments in any glass owner's life, and the internet is full of hacks that make it worse.";

const BODY = `# Cracked Glass Pipe? Read This Before You Light It Again

Last checked: 2026-12-02

You pick up your favourite piece and there it is: a thin silver line running across the bowl that wasn't there last week. Your stomach drops. Is it done? Can you glue it? Can you just keep going and pretend you didn't see it? A **cracked glass pipe** is one of the most common bad-news moments in any glass owner's life, and the internet is full of hacks that make it worse. Mohawk Craft Dispensary gives you the straight answer instead: what a crack means, what heat does to it, and what people actually do next. Adults 19+ only. This is glass-care talk, nothing more.

## Can you fix a cracked glass pipe?

Usually not at home, and glue is not a real fix for anything that gets hot. Small surface marks can sometimes be lived with, but a true crack in a hand pipe is damage to the glass itself, and heat is exactly what makes it grow.

A glass guide we read for this piece puts it plainly. Tape and household glue are not structural repairs for a working pipe. A piece that actually gets fixed gets fixed by a glassblower with real equipment, not with a lighter and some hope. And when the broken bit is a removable part (a bowl piece or a downstem), you don't repair anything. You replace that part and keep the body.

So if you came here asking how to fix a cracked glass pipe, here is the honest version:

1. **Figure out what broke.** Removable part or the pipe body?
2. **Removable part:** swap it for one with the same joint size and type.
3. **Pipe body:** stop lighting it. If the piece matters to you, have a glassblower look at it and decide whether it can be reworked.
4. **Everything else:** retire it.

That's the whole repair manual. No tricks.

## How do you tell a scratch from a crack?

The question that matters is whether the line runs into the structural glass of the bowl, stem or mouthpiece. Look at it under strong light. If a crack enters the wall of the bowl or airway, retire the pipe. Dark residue can hide hairline damage too, so clean the glass gently enough to see the line clearly: if it's still there through clean glass, treat it as damage until you know otherwise.

A chipped decoration or a nick on the mouthpiece is a different headache: a sharp edge, possibly against your lips. If you can't tell how deep the damage goes, getting it looked at is safer than guessing.

## Is a cracked glass pipe safe to use, and how do you stop the crack spreading?

No, it isn't one we'd keep lighting, and there's no reliable way to stop a crack from spreading once heat is involved. Borosilicate glass handles temperature changes far better than ordinary glass, but its own reference page says it can still crack or shatter under rapid or uneven heating. A hand pipe gets exactly that: a hot bowl next to a cool stem, over and over.

Here is the practical risk list, nothing dramatic about it:

- **Heat stress.** Every time the bowl heats and cools, the glass around the crack flexes a little. That's how a hairline becomes a split.
- **Sharp edges.** A cracked piece can split while you're handling it, and split glass cuts.

"Stop the crack spreading" sounds like a fix. It isn't one. The only thing that reliably stops growth is not putting the piece through heat again.

## Why glue and torches are the wrong move

Every forum has someone who sealed a crack with epoxy or "melted it shut" with a kitchen torch. Skip both.

**Glue and tape** don't restore the glass itself. The glass guide we read says tape and household glue are not structural repairs for a pipe that gets used.

**A home torch** is the wrong tool too. The same guide says real borosilicate repair takes high-output torches, a kiln and glassblowing experience, which is why it points you to a professional glassblower instead of a hardware-store torch.

If a piece is handmade or means something to you, ask a glassblower. If it's an everyday hand pipe, retiring it is the sensible call.

## What people do instead

Once a cracked piece is out of the rotation, it doesn't have to go in the trash with a sigh:

- **Keep it as a display piece.** Plenty of people shelve a retired favourite. Just keep it out of reach of children and pets, cracked glass included.
- **Handle it with care.** A cracked piece can have sharp edges, so don't toss it loose in a bag or a drawer.
- **Note what happened.** A dropped pipe, a cold rinse on a hot bowl, a wobbly shelf? Knowing the cause helps you skip the sequel.

## How to keep the next pipe crack-free

Cracks tend to start with knocks, sudden temperature changes and rough handling. Here's the short prevention list:

1. **Let it cool before water touches it.** Running cold water over a warm bowl is a classic way to shock glass.
2. **Store it padded.** A soft case or a cloth pouch beats loose glass rattling against keys.
3. **Set it down on something soft.** Countertops are hard. A folded towel or a silicone mat is not.
4. **Don't tap the bowl on hard edges.** Tap ash out against your palm or a soft surface.
5. **Clean gently.** Cleaning can stress glass too, so go easy with scrubbing and temperature swings. Our step-by-step guide on [how to clean a glass pipe](/resources/how-to-clean-a-glass-pipe) walks through a routine that keeps the glass in one piece.

If you also run a water piece, the same care rules apply to its parts. Our explainer on [what a percolator is](/resources/what-is-a-percolator) covers one of the more fragile ones.

## Cracked glass pipe: quick answers

- **Does glue fix a crack?** No. Household glue isn't a structural repair for glass that gets hot.
- **Is a hairline crack okay?** It means the glass is already damaged. Heat and handling can make it grow.
- **Can a removable bowl be replaced?** Usually, yes. Match the joint size and type.
- **Can a glassblower fix it?** Sometimes. That's their call to make after looking at it.

## Talk glass with us in Scarborough

A cracked glass pipe is a small loss, and it's also a good excuse to learn how to care for the next one. Questions about glass care? Come talk to us at Mohawk Craft Dispensary, 2655 Eglinton Ave E in Scarborough, near Brimley Rd. We keep it plain and practical. Adults 19+ only.

Bring government-issued photo ID.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  robots: { index: true, follow: true },
  alternates: { canonical: CANONICAL },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  description: DESCRIPTION,
  mainEntityOfPage: CANONICAL,
  url: CANONICAL,
  datePublished: "2026-12-07",
  dateModified: "2026-12-07",
  author: { "@type": "Organization", name: "Mohawk Craft Dispensary" },
  publisher: { "@type": "Organization", name: "Mohawk Craft Dispensary" },
};

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let index = 0;
  while ((match = pattern.exec(text))) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    if (match[1] != null) {
      nodes.push(<strong key={`${keyPrefix}-s${index}`}>{match[1]}</strong>);
    } else {
      nodes.push(
        <Link key={`${keyPrefix}-a${index}`} href={match[3]}>
          {match[2]}
        </Link>,
      );
    }
    last = match.index + match[0].length;
    index += 1;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

function isTableSeparator(line: string): boolean {
  return /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(line);
}

function splitRow(line: string): string[] {
  return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim());
}

function MarkdownArticle({ source }: { source: string }) {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let i = 0;
  let key = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i += 1;
      continue;
    }
    const heading = /^(#{1,4})\s+(.+)$/.exec(line);
    if (heading) {
      const level = heading[1].length;
      const Tag = `h${level}` as "h1" | "h2" | "h3" | "h4";
      const id = key;
      key += 1;
      blocks.push(<Tag key={id}>{renderInline(heading[2], `h${id}`)}</Tag>);
      i += 1;
      continue;
    }
    if (line.trim().startsWith("|")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        if (!isTableSeparator(lines[i])) rows.push(splitRow(lines[i]));
        i += 1;
      }
      const [head, ...bodyRows] = rows;
      const id = key;
      key += 1;
      blocks.push(
        <table key={id}>
          {head ? (
            <thead>
              <tr>
                {head.map((cell, cellIndex) => (
                  <th key={cellIndex}>{renderInline(cell, `th${id}-${cellIndex}`)}</th>
                ))}
              </tr>
            </thead>
          ) : null}
          <tbody>
            {bodyRows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((cell, cellIndex) => (
                  <td key={cellIndex}>{renderInline(cell, `td${id}-${rowIndex}-${cellIndex}`)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>,
      );
      continue;
    }
    if (/^[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^[-*]\s+/, ""));
        i += 1;
      }
      const id = key;
      key += 1;
      blocks.push(
        <ul key={id}>
          {items.map((item, itemIndex) => (
            <li key={itemIndex}>{renderInline(item, `ul${id}-${itemIndex}`)}</li>
          ))}
        </ul>,
      );
      continue;
    }
    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\d+\.\s+/, ""));
        i += 1;
      }
      const id = key;
      key += 1;
      blocks.push(
        <ol key={id}>
          {items.map((item, itemIndex) => (
            <li key={itemIndex}>{renderInline(item, `ol${id}-${itemIndex}`)}</li>
          ))}
        </ol>,
      );
      continue;
    }
    const id = key;
    key += 1;
    blocks.push(<p key={id}>{renderInline(line, `p${id}`)}</p>);
    i += 1;
  }
  return <>{blocks}</>;
}

export default function HowToFixACrackedGlassPipePage() {
  return (
    <main className={styles.main}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <article className={styles.article}>
        <MarkdownArticle source={BODY} />
      </article>
      <Footer />
    </main>
  );
}
