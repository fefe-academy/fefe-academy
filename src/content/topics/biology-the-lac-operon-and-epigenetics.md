---
title: "The Lac Operon and Epigenetics"
level: 5
subject: biology
unit: "J"
order: 9
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A boring movie in Paris led to the idea that genes have switches. See how a bacterium decides what to eat, and how our cells remember who they are."
---
One Sunday in the summer of 1958, François Jacob was sitting in a Paris movie theater with his wife, and the movie was dull. He closed his eyes. Two experiments had been going around in his head for months, one with a virus that sleeps inside a bacterium, the other with an enzyme for milk sugar. Suddenly he saw that they were the same thing. In both, something sits on the DNA and keeps the genes quiet until it's taken away. They left in the middle of the film. His boss was away on vacation, so he had to wait for weeks to tell Jacques Monod, who didn't believe a word at first. They argued about it at the blackboard all fall. In 1961, it was in print, and in 1965 they had the Nobel Prize, along with André Lwoff. Genes don't just have a text. They have switches.

## Why not leave everything on?

A bacterium in your gut has about 4,400 genes. If it made all of the proteins at once, it'd burst. It normally lives on glucose. Lactose, the sugar in milk, only comes by now and then. To use it, it needs special enzymes. Without lactose, it has about 5 molecules of them. A few minutes after a glass of milk: 5,000.

![Three states of the lac operon: without lactose the repressor sits on the operator and blocks the polymerase; with lactose the repressor falls off; with lactose and no glucose, CAP helps the polymerase and a lot of messenger RNA is made.](/figures/lac-switch.svg)

| Part | What it does |
| --- | --- |
| *lacZ* | β-galactosidase, splits lactose |
| *lacY* | permease, lets it in |
| *lacA* | a side job |
| **promoter** P | here the polymerase gets on |
| **operator** O | here the repressor sits |
| *lacI* (elsewhere) | makes the repressor, always |

An **operon** is a group of genes with a single switch and a single message. It's practical: what belongs together is made together.

## Two questions, two switches

**Is there lactose?** If not, the repressor sits on O and blocks the way. If there is, a little of it becomes *allolactose*. It attaches to the repressor, which changes shape and lets go.

**Is there glucose?** If there is, why bother with lactose? When glucose runs out, the signal molecule **cAMP** rises. With it, the protein CAP sits down near P and helps the polymerase on. Without it, the promoter's so weak that hardly anything happens.

| Glucose | Lactose | Repressor | CAP | Genes |
| --- | --- | --- | --- | --- |
| yes | no | on O | off | off |
| yes | yes | away | off | a trickle |
| no | no | on O | on | off |
| **no** | **yes** | away | on | **full power** |

It's a little computer: "lactose AND NOT glucose."

![Growth curve of bacteria with both glucose and lactose: fast growth on glucose, a plateau of half an hour, and a second, slower rise on lactose, with the enzyme's amount jumping up during the plateau.](/figures/diauxic-growth.svg)

**Example 1. Two courses.** Bacteria with 0.4 g/L glucose and 0.4 g/L lactose first double every 25 minutes. Then there's half an hour of nothing: they're making new enzymes. Then they double every 50 minutes. After 2 hours of growth on glucose, they've gone up by a factor of $2^{120/25} = 28$.

## The detective work with mutants

Jacob and Monod had no way to read DNA. They used bacteria that were broken, and bacteria that carried a second copy of the operon.

| Mutant | Without lactose | With lactose |
| --- | --- | --- |
| *I⁻* (no repressor) | on | on |
| *Oᶜ* (repressor can't sit down) | on | on |
| *Iˢ* (repressor doesn't let go) | off | off |
| *P⁻* | off | off |

*I⁻* and *Oᶜ* look the same. How do you tell them apart? By adding a good second copy. A good *I* heals the cell, since its repressor floats around and can sit on *any* operator (it works **in trans**). A good *O* doesn't help, as an operator only controls the genes right next to it (**in cis**). A repressor is a key that can be carried around. An operator is a lock that's screwed to the door.

**Example 2.** *I⁺ Oᶜ Z⁺ / I⁺ O⁺ Z⁻*, no lactose. Is there enzyme? The Oᶜ sits in front of a good Z. So yes, always.

## And us?

We have hardly any operons. Each gene has its own switchboard with several positions: **promoter**, **enhancers** that may be a million letters away, and about 1,600 kinds of transcription factors. DNA makes a loop so that they can touch. And there's something else: DNA isn't bare. It's wound around histones.

**Epigenetics** is what changes the *use* of genes without changing their letters, and is passed on when cells divide.

![Two stretches of chromatin. Top: histones far apart, with acetyl groups, and a polymerase working. Bottom: histones packed tightly, with methyl groups on the DNA, and no access.](/figures/open-closed.svg)

| Mark | Where | Effect |
| --- | --- | --- |
| methyl group | on the C of CG in DNA | usually: shut |
| acetyl group | on histone tails | open: it takes away their positive charge, and they let go of DNA |
| long RNA | on a whole X chromosome | shut almost entirely |

That's why a liver cell only has liver cells as daughters, though it has the same DNA as a nerve cell. When DNA's copied, the old strand has its methyl groups and the new one doesn't. An enzyme notices that and adds the missing ones.

**Example 3. Worker or queen?** All the larvae in a beehive have much the same genes. The ones that get royal jelly all the time become queens, the others workers. If you switch off the methylating enzyme in the larvae, most of them become queens even without it.

**How far does it go?** In the winter of 1944 to 1945, the western Netherlands went hungry. Children who'd been in the womb then still had slightly different methyl marks on some genes at 60, and somewhat more diabetes and heart disease. That's well documented. Whether such marks are passed on to grandchildren in humans is another question. Nearly all of them are wiped off in egg and sperm and in the early embryo. So be careful with headlines.

**Example 4. Genomic imprinting.** In about 100 of our genes, a mark remembers whether they came from the mother or the father, and only one of the two is used. If the other one is broken, nobody notices. If it's the one in use, you're missing it completely, though it's "only" one of two.

## Your turn

**What's an operon?** A group of genes with one common promoter and operator, copied together into one message.

**What does lactose do to the repressor?** Turned into allolactose, it attaches to it and changes its shape, so the repressor lets go of the operator.

**When is the lac operon at full power?** When there's lactose but no glucose.

**What is epigenetics?** Changes in how genes are used, passed on when cells divide, without changes in the DNA sequence.

**What does a methyl group on DNA usually do?** It keeps the gene shut.

## What to take away

The text is in the letters, but the cell decides what gets read: with repressors, helpers, and marks on the packaging.
