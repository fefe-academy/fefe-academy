---
title: "How Science Is Done: The Collective, Historical Work"
level: 3
subject: biology
unit: "D"
order: 3
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Almost no scientific result is one person's work, and the checks that make a result trustworthy are social, institutional and spread over decades."
---
And the picture of a lone genius working alone until the truth appears is the version that survives in popular retelling, and it is not how science works.

And the DNA structure is the standard example, and it took Rosalind Franklin's diffraction photographs, Maurice Wilkins's work at King's College, Watson and Crick's model building at Cambridge, and a formal paper, and it took four people and about two years.

And the work of science is collective in three separate ways, and they are the community that checks a result now, the accumulated record that supports it later, and the students who carry the methods on.

## Peer review

And peer review is the first of these, and its modern form has a short history. And Henry Oldenburg, who died in 1677, is regarded as the father of modern scientific peer review, and the term itself was not used until the early 1970s.

And journal Nature made it standard practice in 1973, and the top journals reject more than 90% of the papers submitted to them, which is the point, because the filter is the mechanism.

And peer review is not a certificate of truth, and it is not a test of the truth of the result, because it is a test of the quality of the work and the clarity of the argument.

And there is a prototype in the medical literature, and Ishāq ibn ʻAlī al-Ruhāwī recommended a form of it in his Ethics of the Physician in the 9th century, which is a reminder that the idea is older than the journals.

## The replication problem

And the second check is replication, and here the story is uncomfortable and important.

And the phrase "replication crisis" was coined in the early 2010s, and it describes a situation in which a substantial fraction of published findings in some fields fail to reproduce.

And the causes are well identified, and they are mostly statistical rather than fraudulent. And p-hacking is the biggest one, and it is the practice of running the same data through many separate tests and reporting only the one that crosses the threshold, and the inflation of the false positive rate that follows is exactly the $1 - 0.95^{n}$ calculation from the analysis lesson.

And the second cause is a lack of statistical power, and a study with too few subjects cannot detect an effect even if the effect is real, so it publishes a null result that is then interpreted as evidence of no effect.

And the third is the publication bias, and it is the file-drawer problem, and negative results are much less likely to be published than positive ones, so the published record is systematically tilted.

And Stefan Schmidt's 2009 review opened the modern discussion with the observation that replication is one of the central issues in any empirical science.

And the practical response has been to insist on larger samples, to preregister the hypotheses and the plan of analysis, and to publish null results.

## Credit, priority and the collective

And the third kind of collective work is the sharing of credit and the training of people.

And the priority dispute over the structure of DNA is the most famous, and it is a reminder that the person whose name goes on the paper is not always the person who did the work, and that Rosalind Franklin died in 1958 without the Nobel Prize.

And the way this gets corrected is the citation, and every paper carries the chain of work it depends on, and the citation graph of a field is a map of who built on whom.

And the training is just as important, and a technique only becomes part of the science when enough people can do it that it can be checked, and that is what turns a private discovery into a public method.

## Databases and shared infrastructure

And there is one more collective structure that has quietly become enormous, and it is the shared database.

And the first genome to be sequenced was that of a virus in 1977, the first prokaryote genome in 1995 and the first eukaryotic genome, yeast, in 1996.

And a sequence that is deposited in a shared database becomes checkable by anyone, and it becomes citable, and it becomes reusable, and a hundred later papers depend on it without repeating the work.

And the same is true of the protein structure databases and the collection of fossils, and it is why the rate of progress in some fields accelerates when a good database appears.

### Worked calculation

And the false positive problem can be quantified, and it is worth doing because it explains why replication rates look alarming.

And suppose a study runs 20 independent tests on the same data, and each has a 5% chance of producing a p-value below 0.05 by chance alone, and the tests are independent.

And the chance that at least one of them crosses the threshold is 1 minus the chance that none does, and the chance that none does is 0.95 multiplied by itself 20 times.

And 0.95 to the 20th power works out at about 0.358, and so

$$
P(\text{at least one false positive}) = 1 - 0.358 = 0.642
$$

And so 64%.

And now the power calculation. And suppose the true effect is small, and a study with 10 subjects per group has a 30% chance of detecting it, and with 40 subjects per group it has 80%.

And a single small study has a 70% chance of missing a real effect, and that is the power problem, and it is the reason a null result from one modest study is not evidence of absence.

## Your turn

**What does peer review actually check?** It checks the quality of the work and the clarity of the argument and the adequacy of the methods, and it is not a certificate that the conclusion is true.

**What is p-hacking and why does it inflate false positives?** It is running the same data through many tests and reporting only the one that crosses the threshold, and with 20 tests at a 5% threshold the chance of at least one false positive is about 64%.

**Why is a null result from a small study not evidence that there is no effect?** Because a small study has low statistical power, so a 30% chance of detecting a real effect means a 70% chance of missing one, and the null result therefore carries very little information.

**Why is a shared sequence database scientifically valuable?** Because it makes the result checkable by anyone, citable, and reusable, so later work depends on it rather than repeating it, and the first genome sequence was deposited in 1977.

**What did Henry Oldenburg contribute, and when was the term peer review first used?** Oldenburg, who died in 1677, is regarded as the father of modern scientific peer review, and the term itself was not used until the early 1970s, with Nature making it standard practice in 1973.

## What to take away

Science is collective in three ways at once, and it is checked by peers now, it is supported by the accumulated record later, and it is carried forward by the people it trains.

And peer review filters the literature, and replication tests it, and both have known weaknesses, and the replication crisis is largely a statistics problem rather than a fraud problem.

And the citation and the shared database are the quiet infrastructure that makes the whole thing cumulative, because they let one result be checked, credited and reused by thousands of people who never met the person who produced it.
