---
title: "Extracting DNA from a Eukaryotic Cell"
level: 3
subject: biology
unit: "B"
order: 4
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "DNA is a chemical, and like any chemical it can be taken out of a mixture and cleaned up. The difficulty is that the cell was carefully built to keep it in."
---

## Why would you want the DNA?

Why does molecular biology need DNA that is free of everything else? Every technique in molecular biology starts with the same requirement: DNA that is free of everything else. PCR needs it clean, because a polymerase will happily copy a template that has other nucleic acid mixed into it. Sequencing needs it clean, because a fragment of foreign DNA becomes a line in the output that a reader has to interpret. DNA extraction is also how the material for a vaccine is made. All of them begin with the same physical act of taking DNA out of a cell and getting rid of everything else that was in there.

## When was DNA first isolated, and by whom?

The first isolation of DNA was done in 1869 by Friedrich Miescher. The molecule he separated was called nuclein, and he found it in the nuclei of the white blood cells he collected from surgical dressings. At the time the role of the nucleus was not understood at all.

## Why is eukaryotic DNA extraction more complicated?

A bacterium is a straightforward source of DNA: one membrane, no nucleus, one circular chromosome. Break the membrane and the DNA comes out. A eukaryotic cell is harder, in three specific ways.

First, the DNA is **inside a nucleus**, wrapped around histone proteins into chromatin, and the nucleus is itself a membrane-bound compartment. You have to get through two membranes and undo the packaging to reach it.

Second, the cell contains **other DNA** that you may not want: every mitochondrion carries its own small genome, and a plant cell carries chloroplast genomes besides.

Third, eukaryotic cells are full of **nucleases**: enzymes whose job is to break down damaged DNA, and which are active the moment the cell is broken open. The clock starts the instant you lyse, and the DNA is being chewed from that moment.

## What are the four steps of DNA extraction?

Almost every method is the same four moves with different chemistry.

1. **Lysis.** Break the cell open so the DNA is released into solution.
2. **Removal of proteins.** The DNA is bound to proteins and threaded through lipids and sugars, so those have to go.
3. **Precipitation.** Bring the DNA out of solution so it can be collected.
4. **Purification and resuspension.** Remove the last of the contaminants and put the DNA into a buffer that will not damage it.

## What does each reagent do?

| Reagent | What it does |
|---|---|
| A detergent, such as SDS or Tween-20 | Breaks the lipid bilayer apart, so the cell membrane comes apart and releases its contents |
| A protease enzyme, such as Proteinase K | Digests the proteins, including the histones the DNA is wound around |
| Phenol and chloroform | Separate the DNA from the other cellular components by making them partition into different layers |
| Ethanol or isopropanol | Precipitates the DNA out of the salt solution |
| Salt, such as NaCl | Helps dissolve the DNA and maintain its stability |
| EDTA | Inactivates enzymes such as nucleases by binding the metal ions they need as cofactors |
| Tris-HCl | Holds the pH at the value the extraction needs |

Read that table and the logic of the method is visible. The detergent opens the door. The protease unties the DNA from its packaging. The chelating agent stops the enzymes that would destroy it. The salt keeps it soluble. The alcohol takes it out of solution. Each step is aimed at a different thing that was trying to keep the DNA where it was.

## How do you extract DNA in the classroom?

The reagents have been simplified for school laboratories, and the simplifications are instructive. Dish soap replaces the detergent, because the surfactant in washing-up liquid does the same job on a cell membrane. Table salt replaces the salt solution, a warm incubation replaces the protease enzyme, and cold rubbing alcohol, which is mostly ethanol with some isopropanol, replaces the laboratory ethanol.

A small amount of a cell sample — onion, strawberry, or a cheek swab — is mashed up with the detergent and salt. The mashing does what an enzyme would do to a cell wall in a plant, and the detergent does the rest to the membrane. The mixture is warmed briefly, which helps release the DNA from its proteins. Then the cold alcohol is layered on top and the tube is left alone.

The DNA comes out at the interface, as a white stringy precipitate. The reason it comes out at all is a change in solubility. The DNA is held in solution partly by the salt. Alcohol at that concentration, and cold alcohol especially, does not dissolve it, so it is driven out of the solution and gathers at the boundary.

One detail is worth more than it looks: the alcohol must be **cold**. Warm alcohol is a better solvent for DNA, and at room temperature some of it stays dissolved. The demonstration fails for a physical reason, not because the idea is wrong.

## How do you know you got the DNA?

A white precipitate tells you something came out, not that it was DNA, and certainly not that it was clean.

A **spectrophotometer** measures how much light a solution absorbs at 260 nanometres, where DNA absorbs strongly, and at 280 nanometres, where proteins absorb. The ratio of the two is a purity measure, and for clean DNA it comes out at about 1.8:

$$
\frac{A_{260}}{A_{280}} \approx 1.8
$$

A ratio well below that means protein is still in the sample.

An **agarose gel** separates the fragments by size as an electric field pulls them through a gel. Stained and lit, the DNA appears as bands, and a marker of known sizes alongside tells you the size of what you extracted. If the sample has been chewed up by nucleases, the DNA smears instead of sitting in tidy bands, and that smear is the diagnosis.

## Why does purity matter more than it sounds?

A contaminated extract does not just give a messy result. It gives a **wrong** result, and quietly. Phenol left behind in the sample inhibits the DNA polymerase used in PCR, so the reaction fails and you cannot tell the difference between a negative result and a bad extract. RNA contamination inflates the measured concentration, because RNA absorbs at 260 nanometres too.

## What are the rules of the bench?

Working with these reagents has real hazards and they are not optional. Nothing from the laboratory goes into your mouth: no eating, no drinking, no pipetting by mouth, ever. Gloves on, and change them between samples. The ethanol is highly flammable and stays away from any flame. The tubes and the alcohol layer are chemical waste, never the sink. The extracted DNA is itself potentially infectious.

## Your turn

**What are the four steps of a DNA extraction?** Lysis, removing the proteins, precipitation, and then purification and resuspension. A fifth job follows: establishing what you actually extracted.

**Why does a eukaryotic cell give a harder extraction than a bacterium?** Because the DNA is inside a nucleus and wrapped around histone proteins, because the cell also carries mitochondrial and chloroplast DNA you may not want, and because the nucleases that destroy DNA become active the moment you break the cell open.

**What does EDTA do, and why is it in the mixture?** It binds the metal ions that nucleases need as cofactors, which inactivates them. That is what stops the DNA being digested while you are busy trying to extract it.

**Why must the alcohol be cold?** Because warm alcohol dissolves DNA better, so some of it stays in solution and never precipitates out. The demonstration fails for a physical reason rather than because the idea is wrong.

**A sample gives an absorbance ratio of 1.4 at 260 and 280 nanometres. What does that tell you?** That the extract still contains protein, because clean DNA gives a ratio of about 1.8. The extract is not fit for PCR until it is cleaned up further.

## What to take away

DNA extraction is the same four moves every time — open the cell, strip the proteins off, precipitate the DNA, clean it up and put it in a buffer — and every reagent in the mixture is aimed at a different thing that was keeping the DNA where it was.

The eukaryotic cell is the harder case because the DNA is in a nucleus and packaged around histone proteins, because the cell carries other genomes you may not want, and because the enzymes that destroy DNA become active the instant you break the cell open.

A precipitate is not a result. The purity check and the band on the gel are what turn a white stringy thread into evidence you can act on.
