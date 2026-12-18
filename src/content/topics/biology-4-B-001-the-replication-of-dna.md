---
title: "The Replication of DNA"
level: 4
subject: biology
unit: "B"
order: 1
status: "available"
updated: "2026-12-18"
video: null
duration: null
cover: "Copying 6 billion base pairs without a single error is the most impressive piece of chemistry in the cell, and it is done by an enzyme that can read and write at the same time."
---
How does a cell copy its entire genome with such accuracy? Every time a cell divides it copies its entire genome, and in a human that is 6.4 billion base pairs, and the copy has to be accurate to better than one error in a billion nucleotides.

The machine that does it is DNA polymerase, and the accuracy is not a property of the enzyme alone but of a whole system of checks built around it.

## Why is direction a problem in DNA replication?

The chemistry constrains everything. DNA polymerase adds a nucleotide only to a 3' end, and it reads the template only in the 3' to 5' direction, and the two strands of the double helix run antiparallel.

The two strands present different problems, and they get different solutions.

The leading strand is the easy one, because it can be copied continuously in the same direction that the polymerase reads.

The lagging strand has to be copied in fragments away from the fork, and those fragments are the Okazaki fragments, and they are later joined.

## What machinery works at the replication fork?

The fork is where the work happens, and it has three permanent components.

The helicase unwinds the double helix, and it does it by breaking the hydrogen bonds between the bases, and it uses the energy of ATP to do it, and it moves at about 1,000 nucleotides per second.

The single-strand binding proteins, or SSB, coat the two separated strands and keep them from reannealing, and without them the fork would simply zip back up.

The primase lays down a short primer of RNA, about 10 nucleotides long, and it has to, because DNA polymerase cannot start a strand from nothing, it can only extend one.

## How does proofreading improve replication accuracy?

The accuracy is where the interesting part is.

DNA polymerase makes about one error per 100,000 nucleotides on its own, and its intrinsic error rate is lower than that because it does three separate checks.

The first is geometric, and it is that the enzyme reads the incoming nucleotide against the template and rejects any that does not form correct hydrogen bonds, and the pocket is shaped so that a mismatched base simply does not fit.

The second is kinetic, and it is that the correct nucleotide is held more tightly and therefore stays in the active site longer, and the wrong one is ejected faster.

The third is chemical, and it is that the enzyme uses two metal ions, and the wrong geometry of a mismatched pair causes the metal ions to displace the growing end and abort the synthesis.

The fourth check happens afterwards, and it is the proofreading exonuclease activity, and the enzyme can back up, cut out the last nucleotide it added, and try again.

With all of that together, the fidelity of replication is better than one mistake per $10^9$ nucleotides added.

That number matters more than it looks, because it is why the mutation rate in humans is about 1 in 100 million base pairs per generation, and why your genome is not a random string.

## How does repair work, and what if it fails?

Some damage gets past all of that, and the cell has a repair machinery that is even more sophisticated than the copying machinery.

The repair systems are specialized by the damage, and the nucleotide excision repair system cuts out a distorted stretch, the base excision repair system removes a single damaged base with the help of DNA glycosylases, and the mismatch repair system fixes errors that slipped past replication.

The human mutation rate, though, is not set by polymerase fidelity alone. It is set by how many divisions a cell goes through and how well the repair keeps up, and that is why the mutation rate in the sperm rises with the father's age and why the rate in the egg is much lower.

The telomeres are the last line of defense, and they are the repetitive ends of the chromosomes, and they exist because the enzymes that copy DNA cannot copy the extreme 3' end of a strand, and so without telomeres every chromosome would lose a little at each division.

The enzyme that maintains them is telomerase, and it is active in germ cells and stem cells and mostly inactive in the rest of the body, and telomere shortening in somatic cells is one of the clocks that counts divisions.

## How fast does DNA copying happen?

The speed was first measured with bacteriophage T4 replicating inside E. coli, and at 37 degrees Celsius the rate of DNA elongation was 749 nucleotides per second.

With multiple origins firing at once, a human chromosome is copied in about an hour, and the whole genome takes roughly eight hours.

### How do you work through the calculation?

The numbers of replication deserve to be done once, because they show how the fidelity requirement scales.

The human diploid genome is 6.37 gigabase pairs, and S phase takes about eight hours, and that is 8 times 3,600, or 28,800 seconds.

The average rate at which the whole genome is copied is

$$
\frac{6.37 \times 10^9}{28{,}800} = 2.2 \times 10^5 \text{ base pairs per second}
$$

That is the rate for the genome as a whole, and it is spread across roughly 10,000 replication origins, so a single fork moves at only a few hundred base pairs per second, and the measured figure for one fork is 749 nucleotides per second.

Now the error budget. One division copies 6.37 times 10 to the 9 base pairs, and if the final fidelity after proofreading and mismatch repair is one error per 10 to the 9 base pairs copied, then the expected number of errors per division is

$$
6.37 \times 10^9 \times 10^{-9} = 6.4
$$

About six errors per division, and that is the raw material of mutation, and the number that reaches a gamete matters for evolution, and in human germ cells it works out at about 70 new mutations per child.

The second calculation is the telomere. Human telomeres are 5 to 10 kilobase repeats, and the end-replication problem loses between 50 and 200 base pairs per division, and that loss makes telomere length a clock.

## Your turn

**Why is the lagging strand made in fragments?** Because DNA polymerase can only synthesize in the 5' to 3' direction while the two template strands run antiparallel, so the strand that would have to be copied backwards is made as short Okazaki fragments, each one starting with its own RNA primer.

**How does the cell keep its error rate near one in a billion?** With three checks inside the polymerase, a geometric fit check, a kinetic discrimination and a chemical check using the metal ions, plus a proofreading exonuclease that removes the last nucleotide and retries.

**A cell completes replication with about six errors still in its genome. What happens to most of them?** The repair systems fix them, and the nucleotide excision, base excision and mismatch repair pathways act on the distorted or mismatched DNA, and only the errors that escape all of that reach the daughter cell.

**Why do the ends of chromosomes need telomeres?** Because the enzymes that copy DNA cannot copy the extreme 3' end of a strand, so each division would shorten the chromosome a little, and telomerase maintains the repeats in the cells that need them.

**What fraction of the human genome must be copied per second to replicate it in eight hours?** 6.37 times 10 to the 9 base pairs divided by 28,800 seconds is about 221,000 base pairs per second, and that is much slower than a single fork because the genome is copied in parallel from thousands of origins.

## What to take away

DNA replication is a directional problem, and the cell solves it with a leading strand, a lagging strand made of Okazaki fragments, a helicase, single-strand binding proteins, RNA primers and a polymerase that cannot start a strand on its own.

The accuracy comes from three checks inside the enzyme and a fourth proofreading step outside it, and together they bring the error rate to better than one in a billion nucleotides.

The cell adds a repair system on top of that, and the small residue that survives everything is the raw material of mutation, cancer and evolution.
