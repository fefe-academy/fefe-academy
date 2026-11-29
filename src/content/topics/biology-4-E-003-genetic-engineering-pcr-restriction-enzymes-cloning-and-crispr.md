---
title: "Genetic Engineering: PCR, Restriction Enzymes, Cloning and CRISPR"
level: 4
subject: biology
unit: "E"
order: 3
status: "available"
video: null
duration: null
cover: "Four tools that let you read, cut, copy and rewrite DNA, and the fourth one changed what biology is allowed to ask."
---
And modern molecular biology is four tools, and they are the tools for reading a sequence, cutting one, copying one and editing one, and the fourth of them is the reason the other three still matter.

And the four are the polymerase chain reaction, the restriction enzymes, molecular cloning and CRISPR.

## Reading: the polymerase chain reaction

And PCR was invented in 1983 by Kary Mullis at Cetus Corporation, and he and Michael Smith shared the Nobel Prize in Chemistry in 1993.

And the idea is to make a target region copy itself over and over, so that a few molecules become billions and can be read easily.

And the reaction needs a template, two primers that bracket the target and are complementary to its ends, a thermostable polymerase and the four deoxynucleotide triphosphates.

And the cycle has three steps, run 20 to 40 times.

And the denaturation step heats the reaction to 94 to 98 degrees Celsius for 20 to 30 seconds, which separates the strands by breaking the hydrogen bonds, and it does not break the covalent bonds of the backbone, which is why the polymerase has to be thermostable.

And the annealing step drops the temperature to 50 to 65 degrees Celsius for 20 to 40 seconds, which lets the primers pair with the template, and the temperature is set about 3 to 5 degrees below the melting temperature of the primers.

And the extension step holds it at 72 degrees Celsius, which is close to the optimum for Taq polymerase, and the polymerase extends the primer.

And the math of it is simple, and every cycle doubles the product, so after $n$ cycles the number of copies is $2^n$ from a single starting molecule.

## Cutting: restriction enzymes

And the restriction enzymes are the scissors, and they were found because bacteria were defending themselves.

And the phenomenon was identified in the laboratories of Salvador Luria, Jean Weigle and Giuseppe Bertani in the early 1950s, and in the 1960s Werner Arber and Matthew Meselson showed that the restriction was an enzymatic cleavage of phage DNA, and the 1978 Nobel Prize in Physiology or Medicine went to Arber, Daniel Nathans and Hamilton Smith.

And the enzyme cuts at a specific recognition sequence, usually 4 to 8 bases long, and there are more than 3,600 known restriction endonucleases representing over 250 specificities.

And the frequency of a site follows from its length, and a 4-base recognition sequence would occur by chance every 256 base pairs, a 6-base one every 4,096, and an 8-base one every 65,536, which is why the ones that cut rarely are the useful ones for mapping.

And EcoRI makes sticky ends and SmaI makes blunt ends, and the difference matters because a sticky end pairs with a complementary one, which is how a fragment from one piece of DNA is joined to a fragment from another.

## Copying: cloning

And molecular cloning is the use of that pairing to put a fragment into a vector and to reproduce it.

And the selectable marker is what makes it work, and an antibiotic resistance gene lets you plate the bacteria on antibiotic and keep only the ones that took up the plasmid.

And the screening step is what distinguishes it from cloning in the strict sense, and it is how you know the insert is in the plasmid rather than the empty vector.

## Editing: CRISPR

And CRISPR is the newest of the four, and it comes from the bacterial immune system, and the story is remarkable.

And the CRISPR repeats were first described by Ishino and colleagues in 1987 in E. coli, and in 2001 Mojica and Jansen proposed the name for the family of interrupted repeats they found in 20 species of microbes.

And in 2005 Barrangou showed that after repeated phage infection, S. thermophilus acquired additional spacer sequences and became resistant, and in 2007 the first experimental evidence appeared that CRISPR was an adaptive immune system, and in 2008 Brouns and Van de Oost identified the Cascade complex and the mature CRISPR RNA.

And CRISPR is found in about 50% of sequenced bacterial genomes and nearly 90% of sequenced archaea.

And the key discovery was that the spacers come from phage DNA, so the bacteria store a record of past infections and cut the matching sequence on the next one.

And the tool exploits that, and Cas9 is an enzyme that uses a CRISPR sequence as a guide to find a complementary stretch of DNA and to cut it, and by supplying a designed guide RNA you can direct Cas9 to any sequence you choose.

And the guide needs a PAM, a short sequence next to the target that Cas9 requires, which is a built-in safety check, and engineered versions use a PAM from a different species to widen the possible targets.

And Doudna and Charpentier won the Nobel Prize in Chemistry in 2020 for the technique, and the applications run from gene therapy to the editing of crops and to the treatment of blood disorders.

### Worked calculation

And the PCR amplification is the calculation to do by hand, and it also shows the practical problem with the method.

And start with 100 copies of a target sequence and run 30 cycles, and the number of copies is

$$
100 \times 2^{30} = 100 \times 1.07 \times 10^9 = 1.07 \times 10^{11}
$$

And so 30 cycles takes 100 molecules to about 100 billion, and if each cycle takes about 90 seconds then the whole run takes 45 minutes.

And now the efficiency, and the reason real PCR gives less than the theoretical maximum.

And if the reaction is 95% efficient per cycle, the yield after n cycles is $(1 + 0.95)^n$ rather than $2^n$, and after 30 cycles that is

$$
1.95^{30} \approx 6.7 \times 10^{8}
$$

And so about 670 million instead of 1.07 billion, and the gap widens as the cycle number goes up, which is why the last few cycles of a PCR are usually run for the sake of the long products rather than the yield.

And the starting amount matters too, and 100 copies is already generous, and the practical limit of the method is that at zero starting copies nothing happens at all, which is why the PCR test for a virus needs the virus's genetic material to be present in the sample first.

## Your turn

**A: why does the polymerase have to be thermostable?** Because the denaturation step runs at 94 to 98 degrees Celsius to separate the strands, and an ordinary enzyme would denature at that temperature, and Taq, from the bacterium Thermus aquaticus, survives it.

**A: why are 6-base and 8-base recognition sites more useful for mapping than 4-base ones?** Because they cut far less often by chance, every 4,096 base pairs and every 65,536 base pairs respectively, so the fragments you get reflect the real positions of the sites.

**A: why does a cloning experiment need a selectable marker?** Because you need to know which bacteria took up the plasmid, and an antibiotic resistance gene lets you plate the culture on antibiotic and keep only the transformants.

**A: a PCR starts with 10 copies of a target and runs 25 cycles. How many copies are there at the end?** 10 times 2 to the 25, and 2 to the 25 is 33,554,432, so that is about 3.4 times 10 to the 8 copies.

**A: what does the PAM sequence do in a CRISPR-Cas9 system?** It is a short sequence the Cas9 requires immediately next to the target, and it acts as a built-in check that the guide and the enzyme are in the right place, and engineering a Cas9 that recognizes a different PAM widens the set of sequences that can be targeted.

## What to take away

PCR makes a target readable by copying it exponentially, and restriction enzymes cut at defined sequences with a frequency set by the length of the recognition site, and cloning puts a fragment into a vector and reproduces it.

And CRISPR came from the bacterial immune system, in which bacteria store fragments of past infections and cut the matching sequence on the next one, and the engineered version turns that into a programmable editor.

And the whole toolkit is one idea applied four ways, and that idea is that a nucleic acid is a sequence that can be read, cut, copied and rewritten.
