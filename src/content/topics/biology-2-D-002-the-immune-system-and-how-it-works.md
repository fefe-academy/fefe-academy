---
title: "The Immune System and How It Works"
level: 2
subject: biology
unit: "D"
order: 2
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "A defense that learns the shape of its invaders, remembers them, and can raise a specific response in days. Here is how the immune system works."
---
What problem does the immune system face that no other system has? It
must recognize an invader it has never seen before, destroy it, and then
remember its shape so it can do the job faster next time.

The solution it arrived at is one of the strangest arrangements of cells and molecules in biology, and this lesson works through it.

## What are the two systems and their speeds?

The **innate** system is the older one, and it acts within minutes to
hours. It recognizes general patterns that many microbes share, and it
works in much the same way in every person.

The **adaptive** system is the newer one. It takes days to mobilize, it
is specific to particular molecules, and it leaves behind memory.

The division is not quite as clean as that, and the two talk constantly. Innate signals such as cytokines recruit and activate adaptive cells, and adaptive antibodies feed back into innate killing.

The key mechanism of the adaptive system is **clonal selection**.
**Frank Macfarlane Burnet** proposed it in 1957, building on an earlier
idea of **Niels Jerne**, and from 1976 **Susumu Tonegawa** showed how a
few genes can produce so many different receptors.

## How does clonal selection work?

Each lymphocyte carries receptors of a single specificity. The system
can build at least **$10^{11}$** different B cell receptors, and the
diversity comes from a remarkable piece of genetics.

It is called **V(D)J recombination**. A B cell builds its heavy-chain
gene by cutting and rejoining DNA from three groups of gene segments.
There are about 40 working **V** segments, 23 **D** segments and 6 **J**
segments. The joining itself is imprecise, which adds more variety, and
each heavy chain is then paired with a light chain built in a similar
way.

The arithmetic is worth doing. Ignoring the junctional diversity for a moment, and just multiplying the segments:

$$
40 \times 23 \times 6 = 5{,}520
$$

That is only the heavy chain. A light chain can be built in about 300
ways, which brings the number of pairs to more than a million and a
half. The imprecise joining multiplies that by a far larger factor, and
the number of possible receptors passes $10^{11}$.

The receptors are generated **before** the body ever sees a pathogen, so
some of them fit pathogens that have not existed yet. The price is that
many also fit your own molecules. More than half of newly made B cells
react against the body itself. Most of these are deleted or changed in
the bone marrow, and T cells go through a similar test in the thymus.
The ones that escape can cause autoimmune disease.

The selection comes later. When a pathogen arrives, the cells whose
receptors happen to match it are activated and divide, and each one
becomes a whole population of identical cells called a **clone**. That
is where the name "clonal selection" comes from. Most lymphocytes never
meet their match, and new ones keep replacing them.

### How do you calculate a clonal response's size?

The expansion is dramatic. Suppose a B cell that meets its antigen
divides 17 times before its descendants turn into plasma cells.

The one cell becomes:

$$
2^{17} = 131{,}072 \approx 10^5 \text{ cells}
$$

Each plasma cell secretes on the order of **2,000 antibody molecules per
second**, so the total antibody production from that one original cell
is about:

$$
100{,}000 \times 2{,}000 = 2\times 10^{8} \text{ antibodies per second}
$$

That is about 200 million antibody molecules every second, which helps
to explain how the body can clear many viral infections within a week or
two. Some of the dividing cells take a different path and become
**memory B cells**. They make no antibody for the moment, but they can
persist for **decades**, and they are what makes the second response
faster and stronger.

## What are the two halves of the adaptive response?

There are two types of lymphocyte and they do different jobs.

**B cells** mature in the **bone marrow** and deal with pathogens in the blood and extracellular fluid, and they work by making **antibodies**, which are soluble proteins that circulate.

An antibody has a Y shape, and it is built from four protein chains, two
heavy and two light. The tips of the Y are the **variable regions**,
which differ from one antibody to another, and they bind the
**antigen**. The stem of the Y is the **Fc region**, which is the same
in all antibodies of a class. It tells the rest of the immune system
what to do with whatever the tips have caught.

There are five antibody classes, and they have different jobs. **IgM**
is the first one made. It is five antibodies joined together, which
makes it good at clumping microbes, and it is the one a test looks for
in a recent infection. **IgG** goes into the blood and the tissues,
crosses the placenta, and gives long-term protection. **IgA** is in
saliva, tears and breast milk, and it guards mucosal surfaces. **IgE**
helps to fight parasites, and it is also the one behind allergies.
**IgD** sits on the B cell surface and acts as a receptor.

**T cells** mature in the **thymus**, and they never make antibodies.
They recognize antigen only when it is displayed on the surface of
another cell, held by a **major histocompatibility complex** molecule.

There are three main kinds. **Cytotoxic T cells** find infected cells by
the viral peptides on their surface and make them destroy themselves, a
process called apoptosis. **Helper T cells** coordinate everything. They
release cytokines that activate B cells, macrophages and other T cells,
and without them the adaptive response collapses, which is what happens
in untreated HIV. **Regulatory T cells** damp the response down, and
without them the immune system attacks the body itself.

The response has a shape. The first time, it is slow, takes one to two
weeks to build up, and produces mainly IgM at the start. This is the
**primary response**. When the same antigen returns, the **secondary
response** is fast, produces mainly IgG, and is many times stronger.
Vaccination is based on that difference.

## How do innate and adaptive responses hand over?

The sequence in a lymph node is worth describing because it explains the design.

An antigen reaches a **dendritic cell**, which takes it up, processes it
and displays the fragments on its own surface, held by MHC molecules.
The dendritic cell then travels to a lymph node.

In the node, the dendritic cell meets a **naive T cell** whose receptor
matches. They bind, and the T cell is activated. It then finds a B cell
that has caught the same antigen and helps it, and the B cell divides
and produces plasma cells and memory cells. The T cell does not choose
the antibody. The B cell's specificity was already fixed when it was
made in the bone marrow, apart from small refinements later on. The T
cell's job is to say "now is the time".

That is why the system works. The diversity is generated in advance, and
the selection happens later.

## What happens when the immune system goes wrong?

The failure modes are as interesting as the successes.

**Autoimmunity** is when self-tolerance fails. It causes rheumatoid arthritis, type 1 diabetes, multiple sclerosis, lupus and dozens of other diseases. Most of them are more common in women, and the reason is still not fully explained.

**Allergy** is a misdirected response to something harmless. The body
makes IgE against it, and the IgE binds to mast cells. On re-exposure
the antigen links the IgE molecules together, and the mast cells release
**histamine**, which causes the swelling, the itching and the wheeze. In
anaphylaxis this happens through the whole body at once, and it can be
fatal unless it is treated quickly with epinephrine, also called
adrenaline.

**Immunodeficiency** is when the system is too weak. HIV infects helper
T cells, and without treatment their number falls. The body loses the
coordination it depends on, and infections that a healthy person would
shrug off can become deadly. Modern drugs keep the virus down and the
cell count up. People who take immunosuppressive drugs after a
transplant are open to the same kinds of infection.

## Your turn

**How many different B cell specificities can the V(D)J system
generate?** At least $10^{11}$, from the choice of segments, the pairing
of heavy and light chains and the imprecise joining. That is enough to
give almost any pathogen a match.

**Why does the secondary immune response produce mainly IgG rather than IgM?** Because the first response generated memory B cells, and on re-exposure those memory cells respond faster and have class-switched to IgG.

**Why are other infections so dangerous for a person with untreated
HIV?** Because HIV destroys helper T cells, and without them the
adaptive response cannot coordinate, so infections that are normally
kept out get through.

**What is the difference between clonal selection and clonal expansion?** Clonal selection is the activation of the lymphocyte whose receptor happens to match, and clonal expansion is the many divisions that follow.

**How does a dendritic cell "present" an antigen?** It takes the antigen up, breaks it into peptides, and displays those peptides on its own surface bound to MHC molecules, where T cells can recognize them.

## What to take away

The immune system has an innate half that acts within minutes to hours
and an adaptive half that acts in days and remembers. The adaptive half
is built on clonal selection. V(D)J recombination generates at least
$10^{11}$ possible receptors in advance, and one matching cell can
expand about 100,000 times to produce 200 million antibodies a second. B
cells make antibodies, T cells recognize antigen presented on MHC, and
helper T cells coordinate. The same machinery causes autoimmunity and
allergy when it is misdirected, and its loss leaves people with
untreated HIV open to infections.
