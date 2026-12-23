---
title: "How Science Is Done: The Collective, Historical Work"
level: 3
subject: biology
unit: "D"
order: 3
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "Almost no scientific result is one person's work, and the checks that make a result trustworthy are social, institutional and spread over decades."
---
How is science really done? Mostly by groups of people who check, copy
and build on each other's work, often over many years. The lone genius
who works in private until the truth appears makes a better story, but
it is rarely what happened.

The structure of DNA is a good example. James Watson and Francis Crick
built the model at Cambridge. It rested on X-ray photographs taken by
Rosalind Franklin and Raymond Gosling at King's College London, on work
there by Maurice Wilkins, Alexander Stokes and Herbert Wilson, and on
Erwin Chargaff's finding that DNA holds equal amounts of A and T, and of
G and C. Three papers appeared together in *Nature* on April 25, 1953.

Science is collective in three ways. A community checks each result now,
an accumulated record supports it later, and new scientists are trained
to carry the methods on.

## What is peer review and what is it for?

Peer review is the first of these checks. Before a paper is published,
other experts in the field read it and say what is wrong with it. Henry
Oldenburg, who founded the journal *Philosophical Transactions* in 1665,
is often called its father, because he asked experts for their opinion
on some of what he printed. Formal reviews by outside experts took shape
in the nineteenth century, and the term "peer review" came into general
use only in the 1970s.

The journal *Nature* made it standard practice in 1973. The most
selective journals now turn away more than 90% of the papers sent to
them, many of them before any outside review.

Peer review doesn't certify that a result is true. The reviewers judge
the methods, the quality of the work and the clarity of the argument,
and they seldom repeat the experiment.

The idea is older than journals. In the 9th century the physician Ishāq
ibn ʻAlī al-Ruhāwī recommended that a doctor keep notes on each patient,
so that a council of other doctors could judge whether the treatment had
been right.

## What is the replication problem in science?

The second check is replication: someone else repeats the work and sees
whether the result comes out again. Here the story is uncomfortable, and
important.

The phrase "replication crisis" dates from the early 2010s. It describes
the discovery that, in some fields, a large share of published findings
can't be reproduced. In 2015 a large project repeated 100 psychology
studies and got the same result in fewer than half of them.

The causes are well identified. They are mostly statistical, and
outright fraud is a small part. One of the biggest is p-hacking:
analyzing the same data in many different ways and reporting only the
analysis that crosses the threshold for significance. The more tests are
tried, the more likely it is that one of them passes by chance.

The second cause is a lack of statistical power. A study with too few
subjects will usually miss a real effect, and its result may then be
read as evidence of no effect. When a small study does find something,
the effect it reports is often exaggerated.

The third is publication bias, also called the file-drawer problem.
Negative results are much less likely to be published than positive
ones, so the published record is tilted.

The debate grew from John Ioannidis's 2005 argument that many published
findings are false, and from the failed replications that followed in
psychology and cancer biology. In a 2009 review, Stefan Schmidt called
replication one of the central issues in any empirical science.

The practical response has been to insist on larger samples, to register
the hypotheses and the plan of analysis before collecting any data, and
to publish null results too.

## How do credit, priority and training work collectively?

The third kind of collective work is the sharing of credit and the training of people.

Credit is not always shared fairly. Watson and Crick had seen Franklin's
data without Franklin's knowledge, and their paper gave it only a vague
mention. Franklin died in 1958. The Nobel Prize of 1962 went to Watson,
Crick and Wilkins, and the prize is not given to people who have died.

The everyday tool for giving credit is the citation. Every paper lists
the work it depends on, and the citations of a whole field form a map of
who built on whom.

Training is just as important. A new technique becomes part of science
only when enough people have learned it to check each other's results.

## Why do shared databases matter in science?

One more collective structure has quietly become enormous: the shared
database.

The first complete genome, of a virus called MS2, was sequenced in 1976.
The first genome of a bacterium followed in 1995, and the first of a
eukaryote, yeast, in 1996. GenBank, a shared database for such
sequences, opened in 1982.

Anyone can check, cite and reuse a sequence that is in a shared
database, and a hundred later papers can depend on it without repeating
the work.

The same is true of databases of protein structures and of museum
collections of fossils. Progress often speeds up when a good one
appears. The program AlphaFold learned to predict the shapes of proteins
from the structures stored in the Protein Data Bank.

### How do you calculate the inflated false positive rate?

The false positive problem can be put into numbers, and they help to
explain why so many findings fail to replicate.

Suppose a study runs 20 independent tests where there is no real effect
to find, and each has a 5% chance of giving a p-value below 0.05 by
chance alone.

The chance that at least one of them crosses the threshold is 1 minus the chance that none does, and the chance that none does is 0.95 multiplied by itself 20 times.

0.95 to the 20th power works out at about 0.358, and so

$$
P(\text{at least one false positive}) = 1 - 0.358 = 0.642
$$

That is a 64% chance of at least one false alarm. Tests run on the same
data usually overlap, so the real inflation tends to be smaller than
this, though it is still large.

Power can be put into numbers too. Suppose an effect is real but modest
in size. A study with 10 subjects per group has about a 30% chance of
detecting it, and a study with 40 subjects per group has about 85%.

The small study has a 70% chance of missing a real effect, so a null
result from one modest study says little about whether the effect
exists.

## Your turn

**What does peer review actually check?** It checks the methods, the
quality of the work and the clarity of the argument. It doesn't certify
that the conclusion is true.

**What is p-hacking and why does it inflate false positives?** It is
analyzing the same data in many ways and reporting only the analysis
that crosses the threshold. With 20 independent tests at a 5% threshold
and no real effect, the chance of at least one false positive is about
64%.

**Why is a null result from a small study not evidence that there is no
effect?** A small study has low statistical power. If it has only a 30%
chance of detecting a real effect, it has a 70% chance of missing one,
so a null result carries very little information.

**Why is a shared sequence database scientifically valuable?** Anyone
can check, cite and reuse a sequence stored there, so later work can
build on it without repeating it. GenBank, one of the main ones, opened
in 1982 and now holds sequences from more than 500,000 species.

**How did peer review develop?** Henry Oldenburg, who founded *Philosophical
Transactions* in 1665, asked experts for their opinion on some of what
he printed. Formal reviews by outside experts took shape in the
nineteenth century. *Nature* made them standard practice in 1973, and
the term "peer review" came into general use in the same decade.

## What to take away

Science is collective in three ways at once: peers check it now, the
accumulated record supports it later, and the people it trains carry it
forward.

Peer review filters the literature and replication tests it, and both
have known weaknesses. The replication crisis is largely a problem of
statistics and incentives, and fraud is a small part of it.

Citations and shared databases let one result be checked, credited and
reused by thousands of people who never met the person who produced it.
