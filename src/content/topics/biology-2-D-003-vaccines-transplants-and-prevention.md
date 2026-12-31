---
title: "Vaccines, Transplants and Prevention"
level: 2
subject: biology
unit: "D"
order: 3
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Two of the great medical interventions, and the arithmetic behind both of them. How immunization works, how a body accepts a foreign organ, and what prevents disease in the first place."
---
How do vaccines and transplants both work? They ask opposite things of
the immune system. A vaccine teaches it to recognize an invader, and a
transplant needs it to tolerate something foreign. Both work only if you
understand the machinery underneath.

This lesson is about both, and about prevention, which gets few
headlines and saves many lives.

## How does a vaccine work?

A vaccine is a **rehearsal**. It shows the immune system what a pathogen
looks like, without the disease.

The idea goes back further than most people think. **Variolation**, the
deliberate infection with real smallpox, was practiced in China and the
Ottoman Empire, and later in Britain and colonial America. It killed
about 1 to 2 percent of those who received it, which was a huge
improvement on the 20 to 30 percent death rate of natural smallpox.

In 1796 **Edward Jenner** took the crucial step. He noticed that
milkmaids who had caught **cowpox**, a mild disease, seemed not to catch
smallpox. He took material from a cowpox sore on a milkmaid's hand and
inoculated a local boy with it. Later he deliberately exposed the boy to
smallpox, and the boy did not get it.

Jenner published his work in 1798, and it was the first vaccine
described in print. The word "vaccination" comes from *vacca*, the Latin
for cow. A vaccine presents the immune system with a **harmless version
of the pathogen**, or a piece of it. The immune system responds much as
it would to the real thing, and it keeps the memory.

There are several ways of making that version.

| Type | What it contains | Example |
| --- | --- | --- |
| Live attenuated | Weakened live pathogen | MMR, polio, BCG |
| Inactivated | Killed pathogen | Hepatitis A, rabies |
| Subunit | Only some molecules, often a protein | Hepatitis B, HPV |
| Toxoid | Inactivated toxin | Tetanus, diphtheria |
| Viral vector | A harmless virus carrying a gene | Ebola, some COVID-19 vaccines |
| Nucleic acid | DNA or mRNA that makes one protein | mRNA COVID-19 vaccines |

The first response takes **one to two weeks** to produce high levels of
antibody. The secondary response, on re-exposure, takes only **days**
and produces far more antibody, and that difference is why a booster
works. The World Health Organization estimates that vaccination prevents
**3.5 to 5 million deaths every year**. A study published in *The
Lancet* in 2024 estimated that over the fifty years from 1974 it
prevented **154 million deaths**, of which 146 million were in children
under five.

Smallpox shows what is possible. It killed about three in ten of the
people who caught it, an estimated **300 to 500 million people** in the
twentieth century alone. The last natural case was in 1977, and the
World Health Organization declared it eradicated in 1980. It is still
the only human disease ever eradicated. The only other one is
**rinderpest**, a disease of cattle, declared gone in 2011, and vaccines
made both possible.

### How do you calculate the herd immunity threshold?

This is the number that explains vaccination policy, and it comes from the reproduction number, $R_0$, which is the average number of people one infected person infects in a completely susceptible population.

The **herd immunity threshold** is the fraction that must be immune for the disease to burn out, and it is:

$$
H = 1 - \frac{1}{R_0}
$$

For **measles**, with an $R_0$ of about 15:

$$
H = 1 - \frac{1}{15} = 1 - 0.067 = 0.933 = 93.3\%
$$

About 93 percent of a population needs to be immune. That is why measles
vaccination targets **95 percent**, and why outbreaks start
where the gaps are, often in a single town or district.

For a less contagious disease with an $R_0$ of 2, close to that of a
pandemic strain of influenza:

$$
H = 1 - \frac{1}{2} = 0.50 = 50\%
$$

No vaccine protects everyone who gets it. If it works in a share $E$ of
them, you divide the threshold by $E$ to find the coverage you need. Two
doses of measles vaccine protect about 97 percent of people, so:

$$
\text{coverage needed} = \frac{H}{E} = \frac{0.933}{0.97} = 0.96 = 96\%
$$

That is hard to reach but possible. With a vaccine that protected only
90 percent, the same division would give 104 percent. No amount of
vaccination alone would then be enough, and programs would also have to
find and isolate cases quickly.

## How is a transplant accepted?

A transplant is the opposite problem, and it is harder.

When an organ is transplanted, the recipient's immune system sees it as
foreign. The **major histocompatibility complex** molecules on the
donated cells are the main problem. In humans they are called **HLA**,
they are extraordinarily diverse, and the chance of a perfect match on
all six main antigens is small.

Some grafts are easy. An **autograft** is tissue moved within one body,
such as a skin graft after a burn, and it is accepted with no trouble at
all. An **isograft** is a graft between genetically identical
individuals, such as identical twins, and it is also accepted.

Others are hard. An **allograft** is a graft between two genetically
different members of the same species, and that is the ordinary case,
such as a kidney from a donor to an unrelated person. A **xenograft** is
a graft between different species. A pig heart was transplanted into a
man in 2022, and it worked for about two months. The immune system can
reject a graft in three ways.

**Hyperacute rejection** happens within minutes to hours. It is driven
by **antibodies** that the recipient already has, most often against the
donor's blood group, and that is why the **ABO blood group** has to be
compatible. Babies have not yet made many of these antibodies, so they
can sometimes receive a heart from a donor whose blood group does not
match.

**Acute cellular rejection** happens over days to months and is the most common form. It is driven by **T cells** that recognize the donor's HLA as foreign.

**Chronic rejection** happens over years. It is a slow scarring of the
graft's blood vessels, and it eventually ends many transplants.

The standard treatment is **immunosuppressive drugs**. The main ones are
the calcineurin inhibitors **cyclosporine** and **tacrolimus**, together
with corticosteroids and **antimetabolites**. They hold back the T cells
that do the rejecting, and they leave the patient more open to
infections and to some cancers for as long as they are taken.

More than **100,000 people** are on the organ transplant waiting list in
the United States at any time. About **130 organs** are transplanted
there every day, and about a quarter of the kidneys recovered from
deceased donors are never used. **Dialysis** does part of the work of
the kidneys when they fail, for about 12 hours a week, and it keeps
people alive while they wait. **Xenotransplants**, **3D-printed organs**
and **organoids** are all being worked on because of the shortage.

## How is a program judged?

A vaccine helps only if enough people receive it, on schedule, and if
its effect is measured.

Three numbers decide the result. **Coverage** is the share of the
eligible population vaccinated. **Effectiveness** is the reduction in
disease among the vaccinated compared with the unvaccinated. **Impact**
is the change in the disease in the whole population. The calculation above
connects the first two, and it can be done for any vaccine. Rubella has
an $R_0$ of about 7, so its threshold is $1 - 1/7 = 0.857$, and one dose
of vaccine protects about 97 percent of people:

$$
\text{coverage needed} = \frac{H}{E} = \frac{0.857}{0.97} = 0.88 = 88\%
$$

Measles needs about 96 percent and rubella about 88. The two vaccines
are usually given in the same injection, so a program that reaches its
measles target stops rubella too.

The world's plan for this decade, the Immunization Agenda 2030, aims for
**90 percent coverage** with the main childhood and adolescent vaccines.
The World Health Organization estimates that meeting its goals would
prevent about **50 million deaths** in ten years. More than half of the
children who receive no vaccines live in a small number of countries,
many of them with conflict or weak health systems, so a child often
misses out because the vaccine never arrives.

## What does prevention mean?

Prevention gets little attention, and it is very effective. Clean water
is the best example. Cholera was one of the great killers of the
nineteenth century, and contaminated water carried it. In 1854 John Snow
mapped the cholera cases in Soho, in London, and traced them to the
Broad Street pump. His map was one of the founding acts of epidemiology,
and the lasting answer was a safe water supply.

Malaria is fought by **vector control**. The mosquito is the vector that
carries the parasite, so bed nets treated with insecticide, indoor
spraying and clearing standing water all break the chain.

Antibiotics have to be protected too. They work against bacteria and do
nothing against viruses, and using them when they are not needed drives
resistance, which is now a serious global problem.

Bacteria acquire resistance by **mutation**, and by picking up
**resistance genes on plasmids** from other bacteria. The plasmid route
is the fast one. It is one reason why the problem is worse in hospitals,
where antibiotic use is heavy and many bacteria already carry plasmids.
A large study published in *The Lancet* in 2024 projected that by 2050
resistant infections could directly cause about **1.9 million deaths a
year** and play a part in about 8 million.

## Your turn

**A disease has an $R_0$ of 6. What is the herd immunity threshold?** $1 - 1/6 = 0.833$, so about 83 percent.

**Why is a skin graft from a person's own leg not rejected?** Because it is an autograft, and the tissue carries the same identity markers, so the immune system recognizes it as self.

**What is the difference between hyperacute and acute cellular
rejection?** Hyperacute rejection happens within minutes to hours and is
driven by antibodies the recipient already has, most often against blood
group antigens, and acute cellular rejection happens over days to months
and is driven by T cells reacting to the donor's HLA.

**Why is antibiotic resistance worse in hospitals?** Because antibiotic use is heavy, which selects for resistant strains, and because many of the bacteria there already have plasmids with resistance genes that they can pass on to others.

**How many lives does the WHO estimate vaccination saves each year?**
Between 3.5 and 5 million.

## What to take away

A vaccine teaches the immune system to recognize an invader without the
disease. The herd immunity threshold of $1 - 1/R_0$ sets the coverage
needed. For measles it is 93 percent, or about 96 percent once the
effectiveness of the vaccine is taken into account. A transplant needs
the immune system to tolerate something foreign, so blood groups are
matched to prevent hyperacute rejection and immunosuppressants hold back
acute rejection. Prevention, from clean water to bed nets to careful use
of antibiotics, saves lives before anyone needs treatment.
