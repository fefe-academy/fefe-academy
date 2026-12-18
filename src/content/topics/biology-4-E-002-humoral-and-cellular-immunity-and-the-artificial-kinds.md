---
title: "Humoral and Cellular Immunity, and the Artificial Kinds"
level: 4
subject: biology
unit: "E"
order: 2
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Two kinds of specific immunity, one that works with antibodies in the blood and one that works with cells attacking other cells, and a set of tricks we use to fake the first one."
---
And the adaptive response splits into two halves, and they are not two versions of the same thing but two different solutions to two different problems.

And the humoral response deals with what is outside the cells, and the cellular response deals with what is inside them, and the split is not arbitrary, it follows from what the two kinds of pathogen do.

## Humoral immunity: fighting what is outside the cells

And the humoral response is the antibody response, and it is carried out by B cells and by the plasma cells they turn into.

And the B cell that recognizes an antigen does three things, and it proliferates, and it secretes antibody, and it becomes a memory cell.

And the antibody itself is the elegant part, and it is a Y-shaped protein of about 150 kilodaltons and about 10 nanometers across, and it is built from four chains, two heavy and two light, and each chain is a series of immunoglobulin domains of about 110 amino acids each.

And the variable domains at the tips are what bind the antigen, and the constant domains at the base are what recruit the effector machinery, and the split is what allows one antibody to be adapted to many different targets without rebuilding it.

And the stem of the Y is the Fc region, and it is what macrophages and natural killer cells bind to through their Fc receptors, and it is also what the complement protein C1q binds to, and IgG and IgM can do that but IgA cannot, which is why IgA does not activate the classical complement pathway.

And the antigen binding fragments are the two Fab regions, and they are the parts that vary.

And the affinity of an antibody for its antigen improves with time, and that is affinity maturation, and it happens in the germinal centers of the lymph nodes, and it is driven by the hypermutation of the genes for the variable regions, and it is a somatic mutation, and it is deliberate.

And the class of antibody also changes, and that is class switching, and the IgG has an exceptionally long half-life of 3 to 4 weeks because of the FcRn receptor that protects it from breakdown, and IgG3 has mutations at the FcRn binding site that reduce that affinity, which is thought to have evolved to limit the very inflammatory effects of that subclass.

## Cellular immunity: fighting what is inside the cells

And a virus gets inside a cell and the humoral response cannot reach it, and that is what the cellular response is for.

And a cytotoxic T cell, a CD8 killer cell, recognizes a viral peptide presented on class I MHC and kills the infected cell.

And the killing is done by releasing perforin and granzymes, and the granzymes trigger apoptosis in the target, which is a controlled death with no inflammation, which is what you want when the infection is inside a cell and spilling out would be worse.

And helper T cells are the coordinators, and they make cytokines that activate macrophages and that help B cells to class-switch, and the Th1 response is characterized by interferon-gamma and drives cell-mediated immunity, and the Th2 response is characterized by the cytokines that drive humoral immunity.

And the whole thing is regulated by regulatory T cells, and the failure of that regulation is what makes an autoimmune disease, and the common ones are Hashimoto's thyroiditis, rheumatoid arthritis, type 1 diabetes and systemic lupus erythematosus.

## The artificial kinds

And the artificial kinds are the ones we do on purpose, and they are all ways of giving a patient the specific response without the infection.

And the first is active artificial immunity, and that is vaccination, and the vaccine presents the antigen in a form that cannot cause the disease, and the patient makes their own antibodies and memory cells.

And the oldest vaccine is the one against smallpox, and the first successful one was by Edward Jenner in 1796, using cowpox, and the word vaccine comes from vacca, cow.

And the second is passive artificial immunity, and that is the injection of ready-made antibodies, and it works immediately, which matters enormously in the case of rabies, where the vaccine has to be given after the bite because the incubation period is long enough to be beaten.

And the antibodies given for rabies are humanized monoclonal antibodies, and the same technology is used for a wide range of medicines now.

And the third kind is passive natural immunity, and that is the antibodies in the breast milk, and they protect the newborn for the first months.

And the fourth is active natural immunity, and that is the immunity you get from having the disease, and it is the most complete and the most durable, and it is also the most dangerous way to acquire it.

### Worked calculation

And the effectiveness of a vaccine is worth doing, because it is a calculation with a real-world consequence and it depends on the base rate.

And take a vaccine that is 95% effective, and a disease that affects 1 in 1,000 people in a year, and a population of 100,000.

And without the vaccine, the expected number of cases is 100.

And with the vaccine, 95% of the population is protected, so the expected number of cases is 5.

And now the harder question, and the one that actually matters, and that is how much benefit there is for the people who cannot be vaccinated, and the people who cannot be vaccinated are the ones whose immune systems do not respond, and the immunocompromised and the very young.

And if the vaccinated fraction is 95%, then the effective reproduction number falls by a factor of 0.95, and if the disease's reproduction number is 5, then it becomes

$$
R_e = 5 \times 0.05 = 0.25
$$

And below 1 the infection dies out.

And so the threshold for herd immunity is when the vaccination fraction times the effectiveness exceeds 1 over the reproduction number, and for a reproduction number of 5 and full effectiveness that is 80%.

And that is the number that explains why the campaigns that fell below the threshold allowed the outbreaks to continue.

## Your turn

**Why does the cellular response exist if antibodies cannot reach inside a cell?** Because viruses and some bacteria replicate inside cells, and an infected cell must be destroyed from within by a killer T cell that recognizes the viral peptide on the cell surface.

**What does affinity maturation do and how does it work?** It improves the binding strength of an antibody for its antigen over weeks, and it works by hypermutating the genes of the variable regions in the germinal centers and selecting the clones that bind best.

**Why is passive immunity used for rabies rather than the vaccine alone?** Because the vaccine takes weeks to produce immunity and the rabies virus travels to the brain by fast axonal transport, so the ready-made antibodies have to be given immediately while the vaccine builds protection over the following weeks.

**A disease has a reproduction number of 4 and a vaccine is 95% effective. What fraction of the population must be vaccinated to stop transmission?** The effective protection is the vaccination fraction times 0.95, and that must exceed 1 over 4, so the fraction must exceed 1 over 3.8, which is about 0.26, so about 26%.

**Why does IgA not activate complement?** Because the complement protein C1q binds the Fc region, and the Fc region of IgA does not bind C1q, even though IgG and IgM do.

## What to take away

Humoral immunity handles what is outside the cells, with antibodies whose variable ends bind the target and whose constant ends recruit the effectors, and cellular immunity handles what is inside them, by killing infected cells from within.

And both are regulated by helper T cells and by regulatory T cells, and the failure of that regulation is what autoimmune disease is.

And the artificial immunities are the same mechanisms borrowed and aimed, and they differ in whether the body or the laboratory made the antibody.
