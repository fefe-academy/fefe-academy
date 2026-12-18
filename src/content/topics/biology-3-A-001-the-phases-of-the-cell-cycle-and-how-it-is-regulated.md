---
title: "The Phases of the Cell Cycle and How It Is Regulated"
level: 3
subject: biology
unit: "A"
order: 1
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Every time a cut heals and every time a child grows, cells are dividing on schedule, and the schedule is run by checkpoints, chemical clocks and brakes."
---
And a cell that divides at the wrong moment is the whole difference between a healthy body and a tumor. And so every cell in every organism runs its division through a fixed program of stages, with inspection points built into it, and with a molecular clock that decides when the next stage may begin.

And the surprising thing is how similar that program is across the living world. And a bacterium and a human liver cell both copy their DNA before they divide, and both pause at a checkpoint to check that the copy is sound, even though a bacterium has no nucleus and no mitotic spindle.

## The two great halves

And the cell cycle divides into two halves. And the first half is interphase, and the second is the M phase, and interphase is the long one, taking at least 91% of the whole cycle.

And interphase is not a rest. And it is where the cell grows, where it makes the enzymes, ribosomes and mitochondria it will need, and where it copies its entire genome.

And the M phase is the short, dramatic half, made of two processes that normally run together, and they are karyokinesis, in which the nucleus divides, and cytokinesis, in which the cytoplasm, the organelles and the membrane are divided into two cells.

And the naming is old. And Walther Flemming coined the word "mitosis" in 1882, from the Greek word for a warp thread, because the separated chromosomes look like threads pulled apart on a loom.

## G1: the decision to divide

And the first stage of interphase is G1, the first gap. And the word "gap" is misleading if you take it to mean empty, because G1 is the busiest part of the cycle in most cells, and it is where the cell manufactures proteins at a high rate.

And at the end of G1 the cell faces a decision, and there are three answers available. And it can go on into S phase and commit to dividing, or it can leave the cycle altogether and enter G0 and differentiate, or it can arrest in G1 and re-enter later.

And the place where that decision is taken is called the restriction point, and it is the point of no return.

## S: copying the instructions

And the second stage is S phase, for synthesis, and this is where the DNA is copied. And by the end of S phase every chromosome consists of two sister chromatids joined at the centromere.

And the amount of DNA in the cell has doubled and the number of chromosomes has not, and that distinction is worth holding on to, because it is the difference between printing a second copy of a book and printing a second book with twice as many pages.

## G2: preparing for the split

And the third stage is G2, the second gap, and here the cell finishes growing and loads up with the proteins it will need.

And G2 is also the last chance to repair damage, and the checkpoint here is largely run by the tumor protein p53, and if the DNA is damaged p53 either stops the cycle to give the repair machinery time, or it triggers apoptosis, the programmed suicide of the cell.

And when p53 is broken, cells with damaged DNA sail on into the division, and that is one of the central failures that turn into cancer.

## The checkpoints and the brakes

And there are three checkpoints that matter most, and they sit at the end of G1, at the end of G2, and at the metaphase plate in M phase.

And p21 is switched on by p53, so the damage signal and the brake are wired together.

## The molecular clock

And all of this is run by two kinds of protein, cyclins and cyclin-dependent kinases. And the kinases are the workers, and they are always present in the cell, and they are inactive on their own.

And the cyclins are the timers, and they are made at specific moments and bind to the kinases to activate them, and then they are destroyed and the kinases switch off again. And the combination decides the target, so cyclin D with CDK4 pushes the cell through the restriction point and cyclin B with CDK1 launches mitosis itself.

And in G1 the story runs through the retinoblastoma protein, a tumor suppressor. And unphosphorylated Rb sits on the transcription factor E2F and keeps the S phase genes shut, and cyclin D with CDK4 phosphorylates Rb, and phosphorylated Rb lets go of E2F, and E2F transcribes the cyclin E gene.

And the destruction matters as much as the construction. And the anaphase-promoting complex tags the kinetochore proteins and the mitotic cyclins with ubiquitin, and the proteasome destroys them, and then the sister chromatids separate.

And Leland Hartwell, Tim Hunt and Paul Nurse shared the Nobel Prize in 2001 for finding these molecules, and most of the early work was done in yeast, where the genes were named cdc for cell division cycle.

### Worked calculation

And a cultured human cell completes one cycle in 24 hours, and 91% of that is interphase, so the M phase takes

$$
24 \times 0.09 = 2.16 \text{ h}
$$

And interphase takes $24 \times 0.91 = 21.84$ hours.

And a dish starts with $1.0 \times 10^3$ cells and every cell divides once a day, so after $n$ days the number of cells is

$$
N = N_0 \times 2^n
$$

And to reach $1.0 \times 10^9$ cells the culture must multiply by $10^6$, so $2^n = 10^6$, and taking logarithms gives

$$
n = \frac{6 \log_{10}(10)}{\log_{10}(2)} = \frac{6 \times 1}{0.301} = 19.9
$$

And so the culture needs 20 days to go from a thousand cells to a billion.

And that arithmetic is the arithmetic of a tumor as much as of a culture. And a tumor starting from a single transformed cell needs roughly 30 doublings to reach a billion cells, and at one doubling a day that is close to a month, and the doubling time is one of the numbers prognosticians watch most closely.

## Your turn

**Why does the number of chromosomes stay the same through S phase when the amount of DNA doubles?** Because S phase copies the DNA inside each chromosome, so each chromosome becomes two sister chromatids joined at the centromere, and they are still counted as one chromosome until they separate.

**What would happen if the metaphase checkpoint were removed?** Cells would enter anaphase with chromosomes that were not all attached to the spindle, and would be pulled unevenly to the poles, so the daughters would end up with the wrong number of chromosomes, which is aneuploidy.

**A cell has passed the restriction point. What is it committed to?** To copying its DNA in S phase and completing the division, and it will go on even if conditions turn unfavorable, because the cycle is now driven by its own internal machinery.

**Which protein links DNA damage to the cell cycle brakes?** The tumor protein p53, which activates the inhibitor p21, and p21 then blocks cyclin-kinase complexes and arrests the cell in G1.

**A culture of 500 cells divides every 6 hours. How many cells are there after 24 hours?** Four doublings have happened, so the number is $500 \times 2^4 = 500 \times 16 = 8{,}000$ cells.

## What to take away

The cell cycle is not a timer that runs on its own. It is a sequence of stages separated by checkpoints, and the checkpoints ask whether the previous stage was done properly before allowing the next one to start, and the answers come from cyclins, which switch kinases on and off by arriving and then being destroyed.

G1 is where the decision to divide is made, S phase copies the DNA, G2 checks the copy, and the M phase separates the chromosomes and cuts the cell in two.

And the brakes matter as much as the engine, because p53, p21, p27 and p16 exist to stop a cell that should not be dividing, and every one of them is a tumor suppressor.
