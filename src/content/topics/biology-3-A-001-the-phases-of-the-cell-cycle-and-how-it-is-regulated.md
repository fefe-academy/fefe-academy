---
title: "The Phases of the Cell Cycle and How It Is Regulated"
level: 3
subject: biology
unit: "A"
order: 3
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Every time a cut heals and every time a child grows, cells are dividing on schedule, and the schedule is run by checkpoints, chemical clocks and brakes."
---
What are the phases of the cell cycle, and how is it regulated? A
dividing cell runs through a fixed program of stages, with inspection
points built into it and a molecular clock that decides when the next
stage may begin. When several of these controls fail in the same cell, a
tumor can grow.

The surprising thing is how similar the job is across the living world.
A bacterium and a human liver cell both copy their DNA before they
divide, and both can hold the division back if the DNA is damaged, even
though a bacterium has no nucleus and no mitotic spindle.

## What are the two halves of the cell cycle?

The cell cycle has two parts, interphase and the M phase. Interphase is
by far the longer one. In a human cell that divides once a day it takes
about 95% of the cycle, and the M phase takes about an hour.

The cell is busy all through interphase. It grows, it makes the enzymes,
ribosomes and mitochondria it will need, and it copies its entire
genome.

The M phase is the short, dramatic part. It is made of two processes
that normally run together. In karyokinesis the nucleus divides, and in
cytokinesis the cytoplasm, the organelles and the membrane are divided
between two cells.

The naming is old. Walther Flemming coined the word "mitosis" in 1882,
from a Greek word for thread, because the chromosomes looked to him like
fine threads.

## What decision does a cell make in G1?

The first stage of interphase is G1, the first gap. The word "gap" is
misleading if you take it to mean empty, because this is where the cell
grows and makes proteins at a high rate.

At the end of G1 the cell faces a decision, and there are three answers available. It can go on into S phase and commit to dividing, or it can leave the cycle altogether and enter G0 and differentiate, or it can arrest in G1 and re-enter later.

The place where that decision is taken is called the restriction point, and it is the point of no return.

## What does the cell copy in S phase?

The second stage is S phase, for synthesis, and this is where the DNA is copied. By the end of S phase every chromosome consists of two sister chromatids joined at the centromere.

The amount of DNA in the cell has doubled and the number of chromosomes
has not, because two joined chromatids still count as one chromosome.
Think of a book and its photocopy tied together with string and counted
as one parcel.

## What happens in G2 before the split?

The third stage is G2, the second gap, and here the cell finishes growing and loads up with the proteins it will need.

G2 is also the last chance to repair damage. Two enzymes called ATM and
ATR sense damaged DNA, and they keep the switch for mitosis turned off
until the repair is done. The tumor protein p53 helps to hold the cell
there. If the damage is too great, p53 can trigger apoptosis, the cell's
own program for taking itself apart.

When p53 is broken, cells with damaged DNA can go on dividing. It is
broken in about half of all human cancers.

## What are the checkpoints and the brakes?

There are three checkpoints that matter most, and they sit at the end of G1, at the end of G2, and at the metaphase plate in M phase.

The brakes are proteins that block the machinery of the clock, which the
next section describes. When DNA is damaged, p53 switches on the gene
for p21, and p21 stops the cell in G1. A related brake, p27, holds back
cells that are not receiving signals to grow. A third, p16, blocks the
two kinases that push a cell out of G1, CDK4 and CDK6.

## How does the molecular clock work?

All of this is run by two kinds of protein, cyclins and cyclin-dependent
kinases, or CDKs. The kinases are the workers. They are present
throughout the cycle, but they are inactive on their own.

The cyclins are the timers. They are made at specific moments and bind
to the kinases to activate them, and then they are destroyed and the
kinases switch off again. The combination decides the target. Cyclin D
with CDK4 pushes the cell through the restriction point, and cyclin B
with CDK1 launches mitosis itself.

In G1 the story runs through the retinoblastoma protein, or Rb, a tumor
suppressor. Rb sits on the transcription factor E2F and keeps the S
phase genes shut. Cyclin D with CDK4 adds phosphate groups to Rb, which
makes it let go. E2F then switches on the gene for cyclin E, and the
cell moves toward S phase.

The destruction matters as much as the construction. In mitosis, the
anaphase-promoting complex tags two kinds of protein with ubiquitin, and
the proteasome destroys them. One is securin. Its loss frees an enzyme
called separase, which cuts the cohesin that holds the sister chromatids
together, so they can separate. The other is the mitotic cyclins, and
their loss lets the cell leave mitosis.

Leland Hartwell, Tim Hunt and Paul Nurse shared the Nobel Prize in 2001
for finding these molecules. Hartwell and Nurse worked with yeast, where
the genes were named cdc for cell division cycle. Hunt found the cyclins
in the eggs of sea urchins.

### How do you calculate the length of interphase?

A cultured human cell completes one cycle in 24 hours, and 95% of that
is interphase, so the M phase takes

$$
24 \times 0.05 = 1.2 \text{ h}
$$

Interphase takes $24 \times 0.95 = 22.8$ hours.

A dish starts with $1.0 \times 10^3$ cells and every cell divides once a day, so after $n$ days the number of cells is

$$
N = N_0 \times 2^n
$$

To reach $1.0 \times 10^9$ cells the culture must multiply by $10^6$, so $2^n = 10^6$, and taking logarithms gives

$$
n = \frac{\log_{10}(10^6)}{\log_{10}(2)} = \frac{6}{0.301} = 19.9
$$

The culture needs about 20 days to go from a thousand cells to a
billion.

The same arithmetic applies to a tumor. One transformed cell needs about
30 doublings to reach a billion cells, which is a lump of roughly one
cubic centimeter. A real tumor grows far more slowly than a culture,
because many of its cells die or stop dividing. Doubling often takes
months, so those 30 doublings usually take years.

## Your turn

**Why does the number of chromosomes stay the same through S phase when the amount of DNA doubles?** Because S phase copies the DNA inside each chromosome, so each chromosome becomes two sister chromatids joined at the centromere, and they are still counted as one chromosome until they separate.

**What would happen if the metaphase checkpoint were removed?** Cells would enter anaphase with chromosomes that were not all attached to the spindle, and would be pulled unevenly to the poles, so the daughters would end up with the wrong number of chromosomes, which is aneuploidy.

**A cell has passed the restriction point. What is it committed to?** To copying its DNA in S phase and completing the division, and it will go on even if conditions turn unfavorable, because the cycle is now driven by its own internal machinery.

**Which protein links DNA damage to the cell cycle brakes?** The tumor protein p53, which activates the inhibitor p21, and p21 then blocks cyclin-kinase complexes and arrests the cell in G1.

**A culture of 500 cells divides every 6 hours. How many cells are there after 24 hours?** Four doublings have happened, so the number is $500 \times 2^4 = 500 \times 16 = 8{,}000$ cells.

## What to take away

The cell cycle is a sequence of stages separated by checkpoints. Each
checkpoint asks whether the previous stage was done properly before the
next one may start. The clock itself is made of cyclins, which switch
kinases on when they arrive and let them switch off when they are
destroyed.

G1 is where the decision to divide is made, S phase copies the DNA, G2 checks the copy, and the M phase separates the chromosomes and cuts the cell in two.

The brakes matter as much as the engine. The proteins p53, p21, p27 and
p16 stop a cell that should not be dividing, and losing them helps
tumors to grow.
