---
title: "Selection, Drift and Migration"
level: 5
subject: biology
unit: "K"
order: 7
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A typhoon left about twenty people alive on a tiny island in the Pacific. Today, one in fifteen or so sees no colors. Put numbers on the forces that move genes."
---
Around 1775, a typhoon swept over Pingelap, an island in the Pacific so flat that its highest point is as high as a one-story house. Most of the nearly thousand inhabitants drowned or starved afterward. About twenty were left, among them the king. He carried something that nobody knew about: a broken gene for the cone cells of the eye. He had many children. A few generations later, the first babies appeared who squinted in the sun and saw the world in grays. Today, it's about one in fifteen people there, while in the rest of the world it's one in 30,000. Nobody had selected that. It's not useful, apart from the fact that they're excellent at fishing on moonlit nights. It was simply luck, good for the gene and bad for the people. Chance can do what selection can't.

## Three forces

Hardy and Weinberg described a world in which nothing happens. Here's what moves it:

| Force | What it does | How strongly |
| --- | --- | --- |
| **selection** | makes useful ones more common | $s$, from 0 to 1 |
| **drift** | chance, in any direction | $1/(2N)$: strong in small groups |
| **migration** | makes populations alike | $m$, share of newcomers |
| (mutation) | supplies new ones | $10^{-5}$ to $10^{-8}$: weak |

## Selection

**Fitness** $w$ is how many offspring a genotype leaves, compared with the best. $w = 1 - s$. Here's a table that solves every problem:

| | AA | Aa | aa |
| --- | --- | --- | --- |
| before | $p^2$ | $2pq$ | $q^2$ |
| fitness | 1 | 1 | $1-s$ |
| after | $p^2$ | $2pq$ | $q^2(1-s)$ |

**Example 1. Moths.** $q = 0.8$ for the light ones, and on sooty trees birds eat 40% more of them ($s = 0.4$): $q' = \frac{0.8 - 0.256}{1 - 0.256} = 0.73$. In a single year!

**Against the sick?** If aa leaves no children ($s = 1$), it becomes very simple: $q_n = \frac{q_0}{1 + nq_0}$.

**Example 2.** From $q = 0.02$ to 0.01: $n = 1/0.01 - 1/0.02 = 50$ generations, so 1,250 years. To 0.001: 950 generations. Recessive alleles hide from selection in healthy people.

![Two curves over 200 generations: an advantageous dominant allele rises fast and then levels off, and a recessive one stays near zero for a long time and then shoots up.](/figures/selection-curves.svg)

**Three directions:** *directional* (one extreme wins: moths), *stabilizing* (the middle wins: birth weight), *disruptive* (both ends win: birds with small and large beaks when there are only tiny and hard seeds).

**When the hybrid wins.** Sickle cell: AA gets malaria ($s$), aa is ill ($t$), Aa has the advantage. Neither allele can win.

**Example 3.** $s = 0.15$, $t = 1$: $0.15/1.15 = 0.13$. In parts of Africa, that's about what you find. Where there's no malaria, it drops.

## Drift

If only 10 people have children, that's 20 draws from the bag. It won't come out exactly 50:50.

![Two graphs with ten zigzag lines each, all starting at 0.5. With a population of 10, most reach 0 or 1 within 30 generations. With 1,000, they stay close to the middle.](/figures/drift-runs.svg)

**Example 4. Small and large.** $p = 0.5$: with $N = 10$, $\sigma = 0.11$. With $N = 10{,}000$: 0.0035.

A neutral allele ends up at 0 or at 1 sooner or later. It reaches 1 with a probability of $p$: a new one, in a single copy, with $1/(2N)$.

- **Bottleneck:** few survive. Northern elephant seals went down to some 20 around 1890. Today there are over 200,000, and they're nearly identical.
- **Founder effect:** few arrive. Pingelap is a bit of both.

**Who's stronger?** Rule of thumb: if $2Ns$ is a lot smaller than 1, chance rules. In a village of 50, even an advantage of half a percent is useless. In a million flies, a hundredth of a percent is enough.

**Example 5. Pingelap.** One king with one allele among 20 people: $q = 1/40 = 0.025$. Today $1/15$ are affected: $q = 0.26$. Ten times as much. Since many marriages are between relatives, the real value is a bit lower.

## Migration

**Example 6.** An island with $q = 0.9$ gets 5% newcomers with $q_m = 0.1$: $0.855 + 0.005 = 0.86$. After 20 generations of this, the difference is only $0.95^{20} = 36\%$ of what it was.

As a rule, *one migrant per generation* is enough to keep two populations from drifting apart. That's why green bridges over highways help, even if only a few animals cross.

## Your turn

**What is genetic drift?** Random changes in allele frequencies from generation to generation, which are strong in small populations.

**Why do harmful recessive alleles last so long?** Most of them are in healthy heterozygotes, where selection can't see them.

**Why is the sickle cell allele common in malaria regions?** Heterozygotes have an advantage over both homozygotes, so it settles at a stable frequency.

**What's the founder effect?** A new population starts from a few individuals, so by chance, its alleles differ from those of the original one.

**What does migration do to two populations?** It makes their allele frequencies more alike.

## What to take away

Selection has a direction, chance hasn't, and migration evens things out. Small groups belong to chance, large ones to selection.
