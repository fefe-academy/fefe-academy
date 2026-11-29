---
title: "The Immune System and How It Works"
level: 2
subject: biology
unit: "D"
order: 2
status: "available"
video: null
duration: null
cover: "An army that learns the shape of its enemies, remembers them, and can raise a specific response in days. How the immune system actually works."
---
And the immune system has a problem that no other system has. And it has to recognize an enemy it has never seen before, kill it, and then remember its shape so it can do it faster next time.

And the solution it arrived at is one of the strangest arrangements of cells and molecules in biology, and this lesson works through it.

## Two systems, two speeds

And the **innate** system is the older one, and it acts within minutes, and it recognizes general patterns rather than specific molecules, and it works the same way in every person and against every invader.

And the **adaptive** system is the newer one, and it takes days to mobilize, and it is specific to particular molecules, and it leaves behind memory.

And the division is not quite as clean as that, and the two talk constantly. And innate signals such as cytokines recruit and activate adaptive cells, and adaptive antibodies feed back into innate killing.

And the key mechanism of the adaptive system is **clonal selection**, and it was proposed by **Frank Macfarlane Burnet** and later given its molecular explanation by **Niels Jerne** and **Georges Köhler**, and it works like this.

## Clonal selection

And each lymphocyte carries receptors of a single specificity. And there are around **10^11** different B cell specificities in a person, and the diversity comes from a remarkable piece of genetics.

And the **V(D)J recombination** system, and this is the cleverest part. And a B cell's antibody genes are built by cutting and rejoining DNA from three separate gene segments, and there are about 40 **V** segments, 27 **D** segments and 6 **J** segments, and then there is additional diversity from the imprecise joining itself, and from the pairing of the heavy and light chains.

And the arithmetic is worth doing. And ignoring the junctional diversity for a moment, and just multiplying the segments:

$$
40 \times 27 \times 6 = 6{,}480
$$

And that is only the heavy chain, and it is only the combinatorial part. And when you add the light chain, and the junctional diversity which adds a factor of about 10^3 or more, you get into the range of 10^11 possible specificities. And the consequence. And the receptors are generated **before** the body ever sees a pathogen, and so a person is born with a repertoire that includes receptors for pathogens that have not existed yet, and the price of that is that they also include receptors for your own molecules, and about **10 percent** of your B cells and T cells react against self, and they are deleted or controlled in the thymus and bone marrow, and the ones that escape cause autoimmune disease. And then the selection itself. And when a pathogen arrives, the ones whose receptor happens to match are activated, and they divide, and they make more of themselves, and the whole population is called a **clone**, and the name "clonal selection" says it all. And the body is full of lymphocytes that will never meet their match, and they die within weeks.

### Worked calculation: the size of a clonal response

And the expansion is dramatic. And a naive B cell that meets its antigen typically divides about **10 to 17 times** before differentiating into a plasma cell, and the standard figure for the multiplier is around **10^5**.

And so one B cell that matches becomes:

$$
10^5 \times 1 = 100{,}000 \text{ cells}
$$

And and each plasma cell secretes on the order of **2,000 antibody molecules per second**, and so the total antibody production from that one original cell is:

$$
100{,}000 \times 2{,}000 = 2\times 10^{8} \text{ antibodies per second}
$$

And that is about 200 million antibody molecules every second, and it is the reason a viral infection can be beaten inside a week. And the memory. And about **10 percent** of the plasma cells become long-lived **memory B cells**, and these are the point of the whole system, because they persist for **decades**, and they are what makes the second response faster and stronger.

## The two halves of the adaptive response

And there are two types of lymphocyte and they do different jobs.

And **B cells** mature in the **bone marrow** and deal with pathogens in the blood and extracellular fluid, and they work by making **antibodies**, which are soluble proteins that circulate.

And an antibody has a Y shape, and it is built from four protein chains, two heavy and two light, and the tips of the Y are the **variable regions**, and they are the part that varies, and they bind the **antigen**. And the Y shape is functional. And the stem of the Y is the **Fc region**, and it is constant across all antibodies of a class, and it is what the immune system recognizes, and it is what carries out the killing.

And there are five antibody classes, and they have different jobs. And **IgM** is the first one made, and it is a pentamer, and it is enormous and excellent at agglutination, and it is the one you detect in a test for a recent infection. And **IgG** is the one that goes into the blood and the tissues and that crosses the placenta, and it is the one that gives long-term protection. And **IgA** is the secretory one, and it is in saliva, tears and breast milk, and it is the one that guards mucosal surfaces. And **IgE** is the one that causes allergies. And **IgD** sits on the B cell surface and acts as a receptor. And **T cells** mature in the **thymus**, and they never make antibodies, and they recognize antigen only when it is displayed on the surface of another cell, held by a **major histocompatibility complex** molecule, and that is a completely different recognition problem.

And there are three kinds. And **cytotoxic T cells** kill infected cells directly, and they detect viral peptides on the surface of infected cells and trigger apoptosis. And **helper T cells** coordinate everything, and they release cytokines that activate B cells, macrophages and other T cells, and without helper T cells the whole adaptive response collapses, which is exactly what happens in HIV. And **regulatory T cells** damp the response down, and without them the immune system attacks itself. And the response has a shape. And it is **primary** at first, and slow, and produces mainly IgM, and it lasts one to two weeks. And it is **secondary** on re-exposure, and fast, and produces mainly IgG, and it is stronger by orders of magnitude, and that is the entire immunological basis of vaccination.

## The handover

And the sequence in a lymph node is worth describing because it explains the design.

And an antigen reaches a **dendritic cell**, and the dendritic cell takes it up and processes it and displays the fragments on its own surface, held by MHC molecules, and it then travels to a lymph node.

And in the node, the dendritic cell meets a **naive T cell** whose receptor matches, and they bind, and the T cell is activated, and then the activated T cell goes and finds a B cell with the same antigen, and it helps it, and the B cell divides and becomes plasma cells and memory cells. And this is the elegant part. And the T cell does not "tell" the B cell what antibody to make. And the B cell's specificity was already fixed when it was made in the bone marrow. And the T cell's job is to say "now is the time", and the B cell makes more of the antibody it already had receptors for.

And that is why the system works. And the diversity is generated in advance, and the selection happens later, and the two are separated.

## When it goes wrong

And and the failure modes are as interesting as the successes.

And **autoimmunity** is when the self-tolerance fails, and it causes rheumatoid arthritis, type 1 diabetes, multiple sclerosis, lupus and a dozen others, and the female predominance in most of these is still not fully explained.

And **allergy** is a misdirected response to something harmless, and the mechanism is a class switch to IgE, and the IgE binds to mast cells, and on re-exposure the antigen cross-links the IgE and the mast cell releases **histamine**, and that causes the swelling, the itching and the wheeze, and in anaphylaxis it is systemic and fatal without adrenaline.

And **immunodeficiency** is when the system is not enough. And in HIV the virus infects helper T cells, and the count falls, and the body loses the coordination it depends on, and what kills is not the virus but the opportunistic infections that get through, and the same thing happens in people who take immunosuppressive drugs after a transplant.

## Your turn

**A: how many different B cell specificities can the V(D)J system generate?** At least 10^11, from the combinatorial choice of segments plus junctional diversity, and that is enough to cover any pathogen that exists or will exist.

**A: a naive B cell expands to 100,000 plasma cells. How many antibodies per second does that produce?** $100{,}000 \times 2{,}000 = 2\times 10^8$, about 200 million per second.

**A: why does the secondary immune response produce mainly IgG rather than IgM?** Because the first response generated memory B cells, and on re-exposure those memory cells respond faster and have class-switched to IgG.

**A: why does HIV cause death by infection rather than by the virus itself?** Because it destroys helper T cells, and without them the adaptive response cannot coordinate, so opportunistic infections get through.

**A: what is the difference between clonal selection and clonal expansion?** Clonal selection is the activation of the lymphocyte whose receptor happens to match, and clonal expansion is the many divisions that follow.

**A: how does a dendritic cell "present" an antigen?** It takes the antigen up, breaks it into peptides, and displays those peptides on its own surface bound to MHC molecules, where T cells can recognize them.

## What to take away

The immune system has an innate half that acts in minutes and an adaptive half that acts in days and remembers. And the adaptive half is built on clonal selection, with about 10^11 possible specificities generated in advance by V(D)J recombination, and one matching cell expanding 10^5 times to produce 200 million antibodies a second. And B cells make antibodies while T cells recognize antigen presented on MHC, and helper T cells coordinate. And the same machinery, misdirected, causes autoimmunity and allergy, and removed, causes the opportunistic infections of HIV.
