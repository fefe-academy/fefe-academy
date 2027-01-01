---
title: "The Hardy–Weinberg Equilibrium"
level: 5
subject: biology
unit: "K"
order: 6
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A question asked between two games of cricket, answered in a page of math that its author was a bit ashamed of, became the foundation of population genetics."
---
In 1908, Reginald Punnett gave a talk about inheritance in London, and somebody in the audience got up. If short fingers are dominant, why don't we all end up with short fingers, three out of four of us? Punnett felt that it was wrong, but he couldn't say why. Back in Cambridge, he asked the man he played cricket with. That was G. H. Hardy, one of the best mathematicians in the world, who was proud that nothing he'd ever done was of any use. Hardy had the answer in no time. He found it so simple that he was embarrassed to publish it, and he sent it to an American journal, where his colleagues wouldn't see it. A German doctor, Wilhelm Weinberg, had found the same thing half a year before. It's likely the most used piece of math that Hardy ever wrote.

## The idea: a big bag of marbles

Throw all the alleles of a population into a bag. A share $p$ is A, a share $q$ is a. Every child draws two.

![A square divided by p and q on both sides, with the areas p squared, two times pq, and q squared, labeled AA, Aa and aa.](/figures/marble-square.svg)

And the children's bag? $p' = p^2 + \frac12\cdot2pq = p(p+q) = p$. The same as before. So dominance doesn't make anything more common. Without an outside force, *nothing changes*. That's the answer for the man in the audience.

![Three curves against the allele frequency q from 0 to 1: p squared falling, q squared rising, and 2pq as an arch with its top of 0.5 in the middle.](/figures/genotype-curves.svg)

**It's like Newton's first law.** No force, no change. Nobody has ever seen a body without any forces on it, and no population fulfills all five conditions. But only against this background can you see that something's pushing.

## Recipe 1: from the sick to the carriers

Always begin with **aa**. It's the only group where you can see the genotype from outside.

**Example 1. Cystic fibrosis.** 1 in 2,500. $q = \sqrt{1/2{,}500} = 0.02$. $p = 0.98$. Carriers: $2\cdot0.98\cdot0.02 = 3.9\%$: one in 25.

**The rarer, the better hidden.** The number of carriers per sick person is $2pq/q^2 = 2p/q$. With $q = 0.02$: 98. With $q = 0.001$: 2,000. Keeping the sick from having children would change hardly anything. Almost all of the alleles are in healthy people. Each of us carries a few such ones without knowing.

## Recipe 2: count alleles

If you can tell all three genotypes apart, *never* take the square root. Count.

**Example 2. Blood group MN.** Of 1,000 people: 298 MM, 489 MN, 213 NN. $p = (596 + 489)/2{,}000 = 0.5425$. Expected: 294.3, 496.4, 209.3.

$$
\chi^2 = \frac{3.7^2}{294.3} + \frac{7.4^2}{496.4} + \frac{3.7^2}{209.3} = 0.22
$$

The limit is 3.84, with *one* degree of freedom: three classes, minus 1, minus 1 for the $p$ we estimated. Fits perfectly. People don't ask each other about their MN group before they get married.

## Recipe 3: more alleles, and X

**Three alleles** (ABO): $(p+q+r)^2 = 1$. O is $r^2$. A and O together are $(p+r)^2$.

**Example 3.** O 44%, A 42%, B 10%, AB 4%. $r = \sqrt{0.44} = 0.663$. $p + r = \sqrt{0.86} = 0.927$, so $p = 0.264$. $q = 1 - 0.927 = 0.073$. Check AB: $2pq = 3.9\%$. ✓

**On X:** men show the frequency directly: $q$. Women: $q^2$.

## When it doesn't fit

Then you know that something's going on. The direction gives it away:

| What you see | Suspects |
| --- | --- |
| too *few* heterozygotes | inbreeding, or two populations counted as one |
| too *many* heterozygotes | heterozygotes have an advantage |
| one homozygote is missing | it dies early |
| alleles change from year to year | selection, migration, or chance in small groups |

**Example 4. Two lakes.** Lake 1: all fish AA. Lake 2: all aa. Somebody takes 50 from each and doesn't say so. $p = 0.5$, expected heterozygotes 50, seen 0. $F = 1$. That isn't inbreeding but a mixed sample, a mistake that's been made more than once.

**How fast is the balance restored?** In *one* generation of random mating, whatever it was like before. If the two lakes flow together, you have 25:50:25 among the first young fish. So you never have to know the history of a population to work with the formula. It's enough that the last round of mating was random.

## Your turn

**What does the Hardy–Weinberg law say?** In a large population with random mating and no outside forces, allele and genotype frequencies stay the same from generation to generation.

**What are the five conditions?** A large population, random mating, no mutation, no migration and no selection.

**Why do you begin with the recessive homozygotes?** They're the only ones you can recognize by their appearance, and their frequency is q squared.

**When mustn't you take the square root?** When you can count all three genotypes. Then you count the alleles.

**What might a lack of heterozygotes mean?** Inbreeding, or that two separate populations were mixed in the sample.

## What to take away

Start with aa, take the root, subtract from 1. If you can count, count. And if it doesn't fit, something's pushing.
