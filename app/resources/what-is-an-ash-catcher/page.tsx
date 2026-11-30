import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import styles from "./article.module.css";

const TITLE = "What Is an Ash Catcher? The Small Glass Add-On That Keeps Your Bong From Turning Brown";
const CANONICAL = "https://mohawkmedicine.com/resources/what-is-an-ash-catcher";
const DESCRIPTION = "Fresh water turns to weak tea because ash reaches the bong, and an ash catcher is the small glass piece that keeps that mess out.";

const BODY = `# What Is an Ash Catcher? The Small Glass Add-On That Keeps Your Bong From Turning Brown

Last checked: 2026-11-25

Fresh water, clear glass, and three pulls later the whole thing looks like weak tea. Sound familiar? Plenty of the mess in a bong never needed to get there in the first place. That's the problem one small piece of glass was built to solve. So, **what is an ash catcher**, what does it actually do, and how do you keep it clean? At Mohawk Craft Dispensary we keep gear talk to hardware facts, sourced and plain. This page is for adults 19+.

## What is an ash catcher?

An ash catcher is a small, removable glass chamber that sits between the bowl and the bong, catching ash and loose debris before they reach the main water. A glassware maker's ash catcher guide describes it as a piece with a male joint on the bottom and a female joint on top: the bottom goes into the bong where the bowl would normally sit, and the bowl goes into the top of the catcher.

So the order, top to bottom, becomes bowl, then ash catcher, then the bong itself. The catcher is the middleman.

## What does an ash catcher do?

An ash catcher keeps the main piece cleaner by giving falling ash and burnt bits somewhere else to land. According to that guide, air slows down as it moves from the narrow joint into the catcher's wider chamber and changes direction, so heavier debris drops to the bottom while the draw carries on into the bong as usual.

That's the honest pitch, and we'll leave it there. Weedmaps puts the purpose the same way: keeping debris out of your water so the bong stays clean for longer. We make no claims about anything beyond that. An **ash catcher bong** setup is a cleaning upgrade, not a magic trick.

What it changes in practice:

- The main water stays clear longer.
- Less gunk coats the downstem and any inner glass.
- Deep cleans of the big piece come around less often.
- The part you clean most often is small and easy to handle.

## Ash catcher bong types: dry vs wet

There are two broad styles, and the difference is whether water goes inside.

| | Dry ash catcher | Wet ash catcher |
|---|---|---|
| Water inside | None (some have a small trap) | Yes, a small amount |
| Inner glass | Open chamber | Usually has its own small perc |
| Weight on the joint | Lighter | Heavier once filled |
| Upkeep | Empty and rinse | Change the water, clean more often |

For a wet catcher, the glassware guide says the water only needs to cover the perc slits or holes. Weedmaps warns that too much water can splash back. The small perc inside a wet catcher is the same idea as the bigger ones built into bongs; our [percolator explainer](/resources/what-is-a-percolator) covers how those are built, so we won't repeat it here.

## How do you pick one that fits?

You pick an ash catcher by matching three things to your bong's joint: size, gender and angle. The glassware guide lays them out:

1. **Size.** Standard joints are 10 mm, 14 mm or 18 mm. They don't swap.
2. **Gender.** The catcher's male end goes into a female joint on the bong.
3. **Angle.** Joints that come out on a slant, common on beaker shapes, take a 45-degree (sometimes 40-degree) catcher. Joints that come straight out the side take a 90-degree catcher.

Weight matters too. A wet catcher full of water hangs off the joint, so a sturdy, well-seated fit is the practical goal. Ash catchers are made for dry flower; the same guide notes there's little ash to catch with concentrates.

## How do you clean an ash catcher?

You clean an ash catcher by pulling it off the bong, shaking it with isopropyl alcohol and coarse salt, then rinsing it well with warm water. Weedmaps gives that method, and suggests a 24-hour soak when it's especially dirty. Our routine:

- **Every session (wet style):** dump and refresh the water. The glassware guide says to change it after each use.
- **When you see build-up (dry style):** tip the debris into the bin and rinse.
- **Deep clean:** catcher into a lidded jar or sealable bag, a spoonful of coarse salt, isopropyl to cover, shake, then let it sit if needed.
- **Finish:** warm-water rinse until no alcohol smell remains, then air-dry fully before it goes back on.

One safety point. Health Canada groups rubbing alcohol with other flammable liquids, and its fire-safety advice is to keep pourable fuels tightly capped and away from flames. Clean away from any lighter, and never refit a catcher that still smells of alcohol.

For the pipe-and-bowl side of cleaning, our step-by-step on [how to clean a glass pipe](/resources/how-to-clean-a-glass-pipe) has the full method.

## Quick recap

- **What is an ash catcher?** A small glass chamber between the bowl and the bong.
- **What does an ash catcher do?** Catches ash and debris so the main piece stays cleaner.
- **Dry or wet:** no water, or a little water with a small inner perc.
- **Fit:** match joint size, gender and angle.
- **How to clean an ash catcher:** alcohol and salt, warm rinse, full dry.

## Gear questions? Ask us in Scarborough

Now you know what is an ash catcher and how it fits on a bong, the rest of the glass vocabulary gets simpler. Mohawk Craft Dispensary is at 2655 Eglinton Ave E in Scarborough, near Brimley Rd. Bring your hardware questions, and we'll give you straight answers.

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
  datePublished: "2026-11-30",
  dateModified: "2026-11-30",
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

export default function WhatIsAnAshCatcherPage() {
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
