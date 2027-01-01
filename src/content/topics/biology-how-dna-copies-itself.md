---
title: "How DNA Copies Itself"
level: 3
subject: biology
unit: "B"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Three billion letters in eight hours with one mistake per book of a thousand volumes. Meet the crew that copies you, and the experiment that showed how."
---
Suppose you had to type out 1,000 thick books, and you had one night for it. You'd be allowed one single typo in the whole lot. Every one of your cells does that before it divides, and about two million of your cells are at it right now, while you're reading this line. And there isn't even a boss.

## The idea

When Watson and Crick published the double helix in 1953, they ended with a sentence that became famous for its modesty. It said that it had **not escaped their notice** that the pairing suggested how the material could be copied.

Since A only fits T and G only fits C, each strand already contains the other one. So you just need to open the ladder and add the missing half on both sides:

```
5'-A T G C C A-3'        5'-A T G C C A-3'   old
3'-T A C G G T-5'   →    3'-T A C G G T-5'   new
```

**Example 1.** One strand reads 5'-GATTACA-3'. What's the other one? 3'-CTAATGT-5'. Read from its own 5' end, it's TGTAATC.

Each of the two new double helixes has **one old strand and one new one**. This is called **semiconservative** replication.

## The proof

There were two other ideas: the old helix could stay together (conservative), or old and new could be mixed in bits (dispersive). In 1958, Matthew Meselson and Franklin Stahl decided the question. They let bacteria grow in food with **heavy nitrogen** (¹⁵N) until all of their DNA was heavy. Then they moved them to normal food (¹⁴N) and took samples after every division. In a fast centrifuge, heavy DNA sinks deeper than light DNA.

![Three test tubes after spinning. Generation 0: one band at the bottom, heavy. Generation 1: one band in the middle. Generation 2: one band in the middle and one above it, equally strong. Next to them are the strands in two colors.](/figures/heavy-light.svg)

| Generation | Conservative would give | **Found** |
| --- | --- | --- |
| 0 | heavy | heavy |
| 1 | half heavy, half light | **all in the middle** |
| 2 | 1/4 heavy, 3/4 light | **half in the middle, half light** |

After generation 1, the first idea was dead, and after generation 2, so was the third. People have called it the most beautiful experiment in biology.

**Example 2.** What share is in the middle after 4 generations? From one helix come $2^4 = 16$. The two old strands are in 2 of them: $\frac{2}{16} = 12.5\%$.

## The crew

![A replication fork. Helicase opens the double helix. On one side, DNA polymerase builds a new strand in one piece. On the other, it works in short pieces, which ligase joins.](/figures/replication-fork.svg)

| Enzyme | Job |
| --- | --- |
| **helicase** | opens the ladder like a zipper |
| **primase** | puts down a short starter |
| **DNA polymerase** | adds matching letters and checks them |
| **ligase** | glues pieces together |

**One direction only.** The polymerase can add letters only to the 3' end. But the two strands run in opposite directions. So on one side, it follows the opening in one go: the **leading strand**. On the other, it has to work backward in short pieces, the **Okazaki fragments**, and ligase joins them: the **lagging strand**.

## How long does it take?

**Example 3. Bacterium.** E. coli has 4.6 million base pairs. From **one** starting point, two forks run around the ring, each at 1,000 base pairs per second:

$$
t = \frac{4.6\cdot 10^6}{1000\cdot 2} = 2300 \text{ s} = 38 \text{ min}
$$

**Example 4. Human.** 6.4 billion base pairs at only 50 per second. With two forks, it'd take $\frac{6.4\cdot 10^9}{100} = 6.4\cdot 10^7$ s, two years! So how do our cells do it in 8 hours? They start in many places at once. How many forks are needed?

$$
k = \frac{N}{v\cdot t} = \frac{6.4\cdot 10^9}{50\cdot 28{,}800} = 4444
$$

That's at least 2,200 starting points with two forks each. In fact, there are about 30,000 to 50,000, since they aren't all busy at the same time.

## Mistakes

The polymerase puts in a wrong letter about once in 100,000. Then it notices, goes back and corrects it. After that, a second crew checks again. In the end, there's about one mistake in a billion letters or even fewer.

**Example 5.** With 6.4 billion letters and one mistake in 10 billion, there's fewer than one new mistake per division. That's rare, but with trillions of divisions, it adds up. This is where **mutations** come from, and with them cancer, but evolution, too.

## A copier in a tube: PCR

Since 1983, people have been able to copy DNA in a small plastic tube. It's heated so that the strands separate, cooled so that starters attach, and then a heat-proof polymerase from a hot spring fills in the rest. Each round takes a few minutes and doubles the amount. After 30 rounds, $2^{30}$ copies have been made, more than a billion. That's enough to find a criminal by a single hair or a virus in your nose.

## Your turn

**What does semiconservative mean?** Each new double helix has one old strand and one new one.

**What does helicase do?** It opens the double helix.

**In which direction can DNA polymerase build?** Only by adding to the 3' end, so the new strand grows from 5' to 3'.

**What are Okazaki fragments?** Short pieces in which the lagging strand is made before ligase joins them.

**Why do human cells start copying in many places?** With only one starting point, it'd take years.

## What to take away

DNA is copied semiconservatively: the strands separate, and each serves as the pattern for a new one. Meselson and Stahl showed it with heavy nitrogen. Helicase opens the helix, polymerase adds matching letters from 5' to 3', and ligase joins the pieces. Proofreading leaves only about one mistake in a billion letters. PCR uses the same idea to copy DNA in a tube.
