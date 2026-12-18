---
title: "The Regulation of Genes and the Genomes"
level: 4
subject: biology
unit: "B"
order: 3
status: "available"
updated: "2026-12-18"
video: null
duration: null
cover: "A human cell has the same genome as every other human cell, and the difference between a neuron and a skin cell is almost entirely in which genes are read and how much."
---
Why do cells with the same genome make different proteins and behave differently? Every cell in your body carries the same genome, roughly the same 6.4 billion base pairs, and yet a neuron and a liver cell are made of entirely different proteins and behave in entirely different ways because different genes are switched on, and how strongly, and when.

The difference is not which genes are present, it is which genes are switched on, and how strongly, and when, and the machinery that does that switching is what this lesson is about.

## How many genes are there?

The human genome holds about 20,000 protein-coding genes spread over 3.1 billion base pairs, and the protein-coding part is only about 1.5% of the DNA.

The rest is not junk. It includes regulatory sequences, introns, repetitive elements, satellite DNA, and a large set of long non-coding RNAs, with estimates of between 16,000 and 100,000 long non-coding RNA genes.

## How does the prokaryotic operon system work?

The simplest and best-understood system is the bacterial operon, and the lac operon of E. coli was the first gene regulation system to be identified, in 1961, by François Jacob and André Lwoff, and the 1965 Nobel Prize in Physiology or Medicine went to Jacob, Lwoff and Monod for it.

An operon is a group of genes transcribed together from one promoter into one polycistronic messenger RNA, and the first gene in the cluster encodes a regulator protein, and the repressor binds the operator and blocks transcription when it is bound.

The trp operon, discovered in 1953, was the first repressible operon, and it works the other way round, because the repressor is inactive until tryptophan binds it.

The repressor can be blocked by an inducer, and that is what happens with lactose, because allolactose, which the cell makes from lactose, binds the lac repressor and inactivates it, and then the enzymes for using lactose are made.

The system is not simply on or off, because it has a second input, and glucose also regulates it through catabolite repression, so the lactose enzymes are made only when lactose is present and glucose is absent.

## How do eukaryotes control genes in many ways?

Eukaryotes do not use operons much, and they regulate genes with a much larger and more varied apparatus.

The first layer is the chromatin itself, and DNA is wrapped around histone proteins to make nucleosomes, and chemical modification of those histones, by methylation, acetylation and phosphorylation, changes how tightly the DNA is packaged and how accessible it is to the transcription machinery.

The second layer is the transcription factors, and there are hundreds of them, and they bind specific sequences near a gene, and some of them are activators that recruit the polymerase and some are repressors that block it.

The third layer is the core promoter, and the general transcription factors assemble there, and they are what actually positions RNA polymerase at the start of the gene.

The fourth layer is the enhancer, which can sit thousands of base pairs away from the gene it controls and loops round to touch it, and that looping is why eukaryotic gene control is combinatorial, because a gene is on only when the right combination of enhancers is bound.

The fifth layer is the RNA itself, and microRNAs pair with messenger RNA and block its translation or trigger its destruction, and the Fire and Mello discovery of microRNA won the Nobel Prize in 2006.

## How does epigenetics control genes without changing the sequence?

There is one more level of control that is not in the sequence at all, and it is the methylation of cytosine bases.

The CpG sites are places where a cytosine is followed by a guanine, and there are about 28 million of them in the human genome, and about 70% of them are methylated in normal cells.

Methylation of a promoter region switches the gene off, by blocking transcription factor binding or by recruiting proteins that compact the chromatin, and the pattern is copied to the daughter cell during replication by a maintenance methylase that reads the old strand and methylates the new one.

That is why a cell type can be stably different from its parent without any change in the sequence, and why one X chromosome is shut down in each female mammalian cell.

## What are genomes made of?

The last thing worth knowing is that genomes are not all the same size.

The first genome sequenced was that of a virus in 1977, and then a bacterium in 1995, and yeast in 1996, and the human genome project started in 1990 and produced its first draft in 2001.

The puzzle is the C-value paradox, which is that the amount of DNA per cell does not track the complexity of the organism, and some amphibians have genomes far larger than the human one.

The excess is mostly repetitive, and much of it is transcribed, and its function is not known.

### How do you work through a calculation?

The arithmetic of gene density and of the cost of a mutation is worth doing, because it explains why the regulation is so tight.

Take 3.1 billion base pairs and 20,000 protein-coding genes, and the average spacing is

$$
\frac{3.1 \times 10^9}{20{,}000} = 155{,}000 \text{ base pairs per gene}
$$

That average hides a huge variation, and some genes are only a few thousand base pairs long while others span millions.

Now the regulatory burden. A typical promoter region carries binding sites for several transcription factors, and the gene body carries sites for dozens of regulatory proteins, and if any single site mutates the binding is lost.

With a base mutation rate of about $10^{-8}$ per base per generation, and about 3 billion bases, the expected number of new mutations per generation is 32, and if the genome has on the order of 10 million regulatory sites, each with a mutation rate of $10^{-8}$, then the expected number of regulatory mutations per generation is

$$
10^7 \times 10^{-8} = 0.1
$$

About one regulatory site in ten generations acquires a change, and that is the timescale on which regulatory evolution works, and it is why a regulatory change can spread through a population long before a change to the protein it controls would be tolerated.

## Your turn

**How does the lac operon decide whether to make the lactose enzymes?** It needs two signals at once, and lactose must be present to inactivate the repressor, and glucose must be absent to relieve catabolite repression, and only with both conditions met are the enzymes made.

**What does methylation of a CpG site do to a gene?** It switches the gene off, by blocking transcription factor binding or by recruiting proteins that compact the chromatin, and the pattern is copied to the daughter cell so the shut state is inherited.

**What is the C-value paradox?** It is that the amount of DNA per cell does not match the complexity of the organism, and some amphibians have far larger genomes than the human one, with most of the excess being repetitive sequence of unknown function.

**A human cell has 3.1 billion base pairs and 20,000 protein-coding genes. What is the average number of base pairs per gene?** 3.1 times 10 to the 9 divided by 20,000, which is 155,000 base pairs per gene.

**Why is the 16S ribosomal RNA gene so useful for classifying organisms?** Because it is present in every prokaryote, because it is long enough to carry a lot of phylogenetic information, and because it diverges slowly, so even very distantly related organisms have comparable sequences.

## What to take away

A human cell has the same genome as every other human cell, and the difference between cell types comes from which genes are read, how strongly and when.

Bacteria do it with operons and repressors, and eukaryotes do it with chromatin modification, transcription factors, enhancers that act from a distance, and microRNAs.

On top of the sequence sits the epigenome, the methylation pattern that is copied at replication and can be reversed, and that is why a cell can be stably different from its parent without a single base changing.
