---
title: "Genetic Engineering: PCR, Enzymes, Cloning, CRISPR"
level: 4
subject: biology
unit: "E"
order: 3
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "Four tools that let you copy, cut, carry and rewrite DNA. The fourth, CRISPR, made it possible to aim a change at almost any gene."
---
What are the four main tools of genetic engineering? One copies a
stretch of DNA, one cuts it, one carries it into living cells that
reproduce it, and one edits it in place. Most projects use several of
them together.

The four are the polymerase chain reaction (PCR), restriction enzymes,
molecular cloning and CRISPR.

## How does the polymerase chain reaction copy a sequence?

Kary Mullis invented PCR in 1983 at Cetus Corporation. He shared the
1993 Nobel Prize in Chemistry with Michael Smith, who had found a way to
make chosen mutations in DNA.

The idea is to copy a target region over and over, so that a few
molecules become billions, enough to detect, to sequence or to clone.

The reaction needs a template, two primers that match the two ends of
the target, a heat-stable polymerase and the four building blocks of
DNA, the deoxynucleotide triphosphates.

The cycle has three steps, run 20 to 40 times.

The first step, denaturation, heats the reaction to 94 to 98 degrees
Celsius for 20 to 30 seconds, which breaks the hydrogen bonds and
separates the two strands. The polymerase has to survive that heat in
every cycle. Before a heat-stable one was used, fresh enzyme had to be
added after each heating.

The second step, annealing, drops the temperature to 50 to 65 degrees
Celsius for 20 to 40 seconds, so that the primers can pair with the
template. The temperature is set about 3 to 5 degrees below the melting
temperature of the primers.

The third step, extension, holds it at 72 degrees Celsius, close to the
best temperature for Taq polymerase, while the enzyme lengthens each
primer along the template.

Every cycle can double the number of copies, so after $n$ cycles a
single starting molecule can become $2^n$ copies.

## How do restriction enzymes cut DNA?

Restriction enzymes are the scissors. Bacteria make them as a defense
against viruses, and that defense is how they were discovered.

In the early 1950s Salvador Luria, Jean Weigle and Giuseppe Bertani
noticed that a virus grown in one strain of bacteria often did badly in
another. In the 1960s Werner Arber and Matthew Meselson showed that an
enzyme was cutting the DNA of the virus. Arber, Daniel Nathans and
Hamilton Smith shared the 1978 Nobel Prize in Physiology or Medicine.

Each enzyme cuts at a specific recognition sequence, usually 4 to 8
bases long. More than 3,600 of these enzymes are known, and between them
they recognize over 250 different sequences.

The length of the sequence sets how often it turns up. By chance a
4-base sequence occurs about every 256 base pairs, a 6-base one about
every 4,096, and an 8-base one about every 65,536. The rare cutters are
the useful ones for mapping, because they give a few large fragments
that can be separated and put in order.

EcoRI leaves sticky ends and SmaI leaves blunt ends. A sticky end has a
short single strand that pairs with a complementary one, which is how a
fragment from one piece of DNA can be joined to a fragment from another.

## How does cloning copy a fragment of DNA?

Molecular cloning uses that pairing to put a fragment into a carrier,
called a vector, which is often a small ring of DNA called a plasmid. An
enzyme called DNA ligase seals the join. The plasmid is then put into
bacteria, which copy it as they multiply.

A selectable marker shows which bacteria took up the plasmid. If the
plasmid carries a gene for antibiotic resistance, you can spread the
bacteria on a plate that contains the antibiotic, and only the ones with
the plasmid grow.

Some of those plasmids will have closed up again without the fragment.
The screening step finds the colonies whose plasmid carries it, by a
color test, by PCR or by sequencing.

## How does CRISPR edit DNA?

CRISPR is the newest of the four, and it began as a defense that
bacteria use against viruses.

Yoshizumi Ishino and colleagues first described the repeats in 1987, in
*E. coli*. Francisco Mojica later found the same kind of repeats in 20
species of microbes, and in 2001 he and Ruud Jansen agreed on the name
CRISPR.

In 2005 Mojica's group and two others noticed that the pieces of DNA
between the repeats, called spacers, match the DNA of viruses that
infect bacteria. In 2007 Rodolphe Barrangou, Philippe Horvath and their
colleagues proved the point with *Streptococcus thermophilus*, a bacterium
used to make yogurt. Cells that survived a virus had added new spacers
from it, and they were now resistant. In 2008 Stan Brouns, John van der
Oost and colleagues showed that the spacers are copied into short guide
RNAs, which lead a group of proteins called Cascade to the matching DNA.

CRISPR is found in about 50% of sequenced bacterial genomes and nearly
90% of sequenced archaeal genomes.

The bacteria are storing a record of past infections. The next time the
same virus arrives, they recognize its DNA and cut it.

The editing tool borrows one enzyme from this system, Cas9, which cuts
DNA wherever its guide RNA finds a match. In 2012 Emmanuelle
Charpentier, Jennifer Doudna and their colleagues showed that the guide
can be designed to order, so Cas9 can be directed to almost any sequence
you choose.

The cut itself is only the start. The cell repairs the break, and the
repair makes the change. It can disable the gene, or it can copy in a
new sequence that was supplied along with the tool.

Cas9 also needs a short sequence called a PAM on the target DNA, right
beside the stretch the guide matches. For the most common Cas9 it is any
base followed by two Gs. The stored spacers have no PAM beside them,
which keeps a bacterium's Cas9 from cutting its own records. Cas9
enzymes from other species, and engineered versions, accept different
PAMs, which widens the choice of targets.

Doudna and Charpentier won the 2020 Nobel Prize in Chemistry for the
technique. Researchers use it to find out what genes do and to improve
crops. The first medicine based on it was approved in late 2023, for the
blood disorders sickle cell disease and beta-thalassemia.

### How many copies does PCR make after n cycles?

Doubling adds up fast, and it also shows where a real reaction falls
short.

Start with 100 copies of a target sequence and run 30 cycles. If every
cycle doubles the number, there are

$$
100 \times 2^{30} \approx 100 \times 1.07 \times 10^9 = 1.07 \times 10^{11} \text{ copies}
$$

Thirty cycles take 100 molecules to about 100 billion. At about 90
seconds a cycle, the whole run takes 45 minutes.

Real PCR gives less, because some strands aren't copied in each cycle.

If the reaction is 95% efficient, each cycle multiplies the number of
copies by 1.95 instead of 2. After 30 cycles, one starting molecule
gives

$$
1.95^{30} \approx 5.0 \times 10^{8} \text{ copies}
$$

That is about 500 million copies from each starting molecule instead of
1.07 billion, and the gap widens with every cycle. In the late cycles
the reaction slows to a plateau, because the primers and nucleotides run
low and the enzyme wears out. A final extension step of several minutes
then completes any unfinished copies.

The starting amount matters too. If the sample holds no copies at all,
there is nothing to amplify, so a PCR test for a virus can only turn
positive when some of the virus's genetic material is in the sample.

## Your turn

**Why does the polymerase have to be heat-stable?** Every cycle starts
at 94 to 98 degrees Celsius to separate the strands, and an ordinary
enzyme would be destroyed. Taq polymerase comes from *Thermus aquaticus*,
a bacterium that lives in hot springs, and it survives the heat.

**Why is an enzyme with an 8-base recognition site more useful for
mapping than one with a 4-base site?** It cuts by chance only about
every 65,536 base pairs, against every 256 for a 4-base site. That gives
a few large fragments that can be put in order instead of thousands of
small ones.

**Why does a cloning experiment need a selectable marker?** Only some of
the bacteria take up the plasmid. If it carries a gene for antibiotic
resistance, a plate containing the antibiotic lets only those bacteria
grow.

**A PCR starts with 10 copies of a target and runs 25 cycles. How many
copies are there at the end if every cycle doubles them?** 10 times 2 to
the power of 25. That power is 33,554,432, so there are about 336
million copies, or 3.4 times 10 to the 8.

**What does the PAM do in a CRISPR-Cas9 system?** Cas9 cuts only where
this short sequence sits right beside the match on the target DNA, so a
bacterium's own stored spacers are safe. Versions of Cas9 that accept a
different PAM can reach other targets.

## What to take away

PCR copies a stretch of DNA exponentially, restriction enzymes cut at
sequences whose length sets how often they occur, and cloning puts a
fragment into a vector that bacteria reproduce.

CRISPR began as a bacterial defense that stores pieces of past viruses
and cuts matching DNA. With a designed guide RNA, it became an editor
that can be aimed at almost any gene.

Three of the four tools depend on base pairing. A primer in PCR, a
sticky end in cloning and a guide RNA in CRISPR each find the right
place by matching a sequence.
