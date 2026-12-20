import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import styles from "./article.module.css";

const TITLE = "Indica vs Sativa: A Straight-Talk Reality Check on the Most Famous Label Words";
const CANONICAL = "https://mohawkmedicine.com/resources/indica-vs-sativa-label-reality-check";
const DESCRIPTION = "Indica vs sativa means less on a label than most people think.";

const BODY = `# Indica vs Sativa: A Straight-Talk Reality Check on the Most Famous Label Words

Last checked: October 25, 2026

Indica, sativa, hybrid. They're the first three words most people learn in cannabis, and they're printed on lots of labels. But **indica vs sativa** means less on a label than most people think. Mohawk Craft Dispensary, on Eglinton Ave E near Brimley Rd in Scarborough, lays out what the words mean, where they came from, and what they don't tell you. Adults 19+.

## Where the words came from

These are old botanical terms. "Cannabis sativa" was named in the 1700s. "Cannabis indica" followed later, describing plants collected from South Asia. Botanists used the names for plant shape and origin: tall, narrow-leaf plants versus shorter, broad-leaf plants.

So the original indica vs sativa split was about how a plant looked and where it grew.

## What happened next

Decades of cross-breeding blended those lines. Most cannabis grown today is a mix of ancestries. That's why "hybrid" is on so many labels, and why many researchers now treat indica and sativa as labels rather than a reliable guide to a plant's chemistry (a 2021 *Nature Plants* study by Watts et al. found indica- and sativa-labelled samples were genetically indistinct genome-wide).

## Indica vs sativa on a Canadian label

Here's what surprises people: indica, sativa and hybrid are **not** required label information under the Cannabis Regulations. The required lines include:

- Class of cannabis
- Net weight
- Packaging date
- Lot number
- Storage conditions and the health warning

When indica, sativa or hybrid appears on a package, it's a producer's descriptor. It doesn't change the product class, and it's not a measured value.

## The quick comparison

| | Sativa | Indica | Hybrid |
|---|---|---|---|
| Origin | Tall, narrow-leaf plant type | Short, broad-leaf plant type | Mixed ancestry |
| What it tells you today | Producer's descriptor | Producer's descriptor | Producer's descriptor; very common |

We're not going to tell you what any of these "do". Effect claims don't belong on a label or in this article. The measured numbers on the package are Total THC and Total CBD.

## Better questions to ask

Instead of starting with indica vs sativa, try:
- What format do I want: flower, pre-roll, extract?
- What does the label say about Total THC and Total CBD?
- What's the packaging date?
- Do I prefer certain aromas?

## What the research says about the labels

In 2021, a study published in *Nature Plants* by Watts and colleagues compared the labels on nearly 300 cannabis samples with their chemistry, and 137 of them with their genetic data. Their finding, in short: the indica and sativa labels did not reliably match the samples' genetic makeup. Samples sold under one label were often genetically similar to samples sold under another.

That's why we say indica vs sativa is a descriptor. It's tradition and marketing shorthand, not a lab measurement.

## Indica vs sativa vs hybrid: what you'll actually see

On menus, you'll often see one of three words next to a product name, sometimes with a ratio like "60/40". Here's how we read them:

| Label | How we read it |
|---|---|
| "Indica" | Producer calls it indica-leaning |
| "Sativa" | Producer calls it sativa-leaning |
| "Hybrid" | Mixed ancestry, per the producer |
| "60/40 indica" | Producer's estimated split |

A ratio is a producer's estimate. It isn't a lab value, and it isn't a required label line.

## Why the words stuck around

They're short, familiar and easy to put on a sticker. People have been using them for decades, so they work as a common language between shoppers and staff. That's fine, as long as everyone understands they're descriptors.

## Words that carry more information

If you want something more concrete than indica vs sativa, look at what's actually measured or required:

- **Total THC and Total CBD**: required lab values on every legal label.
- **Class**: dried cannabis, edible, extract and so on.
- **Packaging date**: when the product was packaged.
- **Optional extras**: some producers list terpenes or minor cannabinoids. Those are measurements too, though optional.

## A note on how we talk about this

We won't tell you that an indica will do one thing and a sativa another. That's an effect claim, and the research above is a good reason to be cautious anyway. What we can do is explain the label, the product class and the format, and help you compare products on the information that's actually printed.

## Learn more

Plan a stop on our [visit page](/visit) and read more explainers in the [guides](/guides). Store details: our [Toronto weed dispensary](/weed-dispensary-toronto/) page.

Indica vs sativa started as plant-shape botany. On today's labels, it's a descriptor, not a measurement. Mohawk Craft Dispensary serves adults 19 and over. Staff ask for ID from anyone who looks under 25.`;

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
  datePublished: "2026-12-20",
  dateModified: "2026-12-20",
  author: { "@type": "Organization", name: "Mohawk Craft Dispensary" },
  publisher: { "@type": "Organization", name: "Mohawk Craft Dispensary" },
};

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /\*\*([^*]+)\*\*|\*([^*]+)\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let index = 0;
  while ((match = pattern.exec(text))) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    if (match[1] != null) {
      nodes.push(<strong key={`${keyPrefix}-s${index}`}>{match[1]}</strong>);
    } else if (match[2] != null) {
      nodes.push(<em key={`${keyPrefix}-e${index}`}>{match[2]}</em>);
    } else {
      nodes.push(
        <Link key={`${keyPrefix}-a${index}`} href={match[4]}>
          {match[3]}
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

export default function IndicaVsSativaLabelRealityCheckPage() {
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
