---
title: "Radioactive Decay: When a Nucleus Decides to Change"
level: 2
subject: physics
unit: "C"
order: 1
status: "available"
updated: "2026-11-30"
video: null
duration: null
cover: "You can never predict when a single atom will decay. You can predict, exactly, how long it takes for half of them to go."
---
And here is a strange fact, and it is worth sitting with before any
arithmetic.

And **you cannot predict when any particular atom will decay.** And you
can predict, precisely, how long it takes for half of a large number of
them to decay.

And this is about radioactive decay, and what it means for something
random to be predictable.

## What decay is

And **radioactive decay is the process by which an unstable atomic
nucleus loses energy by radiation.** And a material full of unstable
nuclei is considered radioactive.

And **three of the most common types of decay are alpha, beta, and gamma
decay.** And the weak force is responsible for beta decay, and the other
two are governed by the electromagnetic and nuclear forces.

And **there are names for the two ends of the process.** And **the
decaying nucleus is the parent radionuclide (or parent radioisotope)**,
and the process produces at least one daughter nuclide. And except for
gamma decay or internal conversion from a nuclear excited state, the
decay is a nuclear transmutation resulting in a daughter with a
different number of protons or neutrons (or both). And when the protons
change, a different element is created.

And **radioactive decay is chemistry in disguise.** And a uranium atom
decays and the daughter is thorium, and the element has changed.

## The randomness

And now the strange part.

And **radioactive decay is a random process at the level of single
atoms.** And according to quantum theory, it is impossible to predict
when a particular atom will decay, however long it has existed.

And **this is not a failure of measurement.** And it is not that we do
not know enough. And the nucleus simply has no clock inside it that says
when.

And **yet, for a significant number of identical atoms, the decay rate
can be expressed as a decay constant or a half-life.**

And **so here is the resolution: the randomness is in the individual case
and the law is in the collective.** And you cannot say which half decays
first, and you can say with great precision how many will have decayed
by a given time.

## Half-life

And the half-life makes this usable.

And **the half-life is the time it takes for half of the nuclei in a
sample to decay.** And after one half-life half remain, after two a
quarter, after three an eighth.

And **the half-lives of radioactive isotopes have a huge range: from
nearly instantaneous to far longer than the age of the universe.**

And **the arithmetic is always the same, and it always starts from a
half.** And wait one half-life and you have half left, wait a second and
you have a quarter.

And **this is how you date things.** And you measure how much is left,
work back through the half-lives, and that is the age. And **carbon-14
has a half-life of about 5,730 years, which is why it dates wood a few
thousand years old but not an oil well.**

And the same law can be written as one smooth formula, and it is the one
to use when the time is not a whole half-life:

$$
N = N_0 e^{-\lambda t}
$$

And $N$ is the number of atoms left, $N_0$ the number you started
with, $t$ the time passed, and $\lambda$ the decay constant, which is
the half-life the other way up:

$$
A = \lambda N, \qquad t_{1/2} = \frac{\ln 2}{\lambda}
$$

And $A$ is the activity, the number of decays each second, so a short
half-life means a large $\lambda$.

### Worked example

And a sample contains 800 atoms of a radioactive isotope whose half-life
is 10 days. How many are left after 30 days, and what is the activity
of the sample then?

*Step one, find the question:* the number of atoms left, and the activity
in decays per day.

*Step two, the givens:* 800 atoms at the start, a half-life of 10 days,
and 30 days.

*Step three, the formulas:* each half-life halves the number, and
$\lambda = \ln 2/t_{1/2}$, where $\ln 2$ is 0.693.

*Step four, substitute:* 30 days is three half-lives, so the number left
is $800 \times (1/2)^3 = 100$ atoms. And $\lambda = 0.693/10 = 0.0693$
per day, so $A = 0.0693 \times 100 = 6.93$ decays a day.

*Step five, the check:* the activity is 8 times smaller than at the
start, because it fell by the same factor as the number of atoms, and
800 atoms at 0.0693 per day is 55 decays a day at the start.

## The half-life says nothing about any single atom

And it does not, because each nucleus decays on its own schedule, and
the half-life is a statement about the crowd and not about any member
of it. And you cannot tell from outside which atoms are about to go.
And so it describes a large sample well and a single atom badly, and
the way to measure it is to watch a lot of atoms at once.

## Where the radioactivity comes from

And there is a second reason to know about this, with nothing to do with
dating.

And **there are 28 naturally occurring chemical elements on Earth that
are radioactive, consisting of 35 radionuclides (seven elements have two
different radionuclides each) that date from before the formation of the
Solar System.** And these 35 are the primordial radionuclides.

And **well-known examples are uranium and thorium, and also naturally
occurring long-lived radioisotopes such as potassium-40.**

And **the radioactivity is all around you and has always been there.**
And the potassium in your muscles is decaying right now, which is why a
banana is slightly radioactive, and why the informal unit of dose is the
"banana equivalent dose".

And **each of the heavy primordial radionuclides sits in one of the four
decay chains**, so a uranium atom is not the end of the story: it decays
into a chain of daughters, each with its own half-life, ending in stable
lead.

## Background radiation and dose

And every living thing is being irradiated all the time, by cosmic rays,
by radon gas coming out of the ground, and by the potassium in its own
body.

And dose depends on the energy absorbed by the mass of tissue that takes
it, so the same activity in a small mass does more harm than in a large
one.

And the units keep that straight. And the activity is counted in
becquerels, one per decay per second, the energy absorbed by the tissue
in grays, and the damage in sieverts. And only the last one says how bad
something is.

## Your turn

**A sample has 800 atoms of a substance with a half-life of 4 days. How many are left after 12 days?** Three half-lives: 800 → 400 → 200 → 100. **100 atoms.**

**Why is carbon-14 useful for dating and uranium-238 not, for the same task?** Carbon-14's half-life is about 5,730 years, so it is useful for material up to tens of thousands of years old. Uranium-238's is about 4.5 billion years, so by the time you have measurable decay, the sample is geologically old.

**A bone has 25% of the carbon-14 it had when the animal died. How long has it been?** Two half-lives: 100% → 50% → 25%. **About 11,460 years.**

**Why does radioactive decay change the element?** Because the number of protons in the nucleus changes, and the number of protons is what defines the element.

**A rock contains uranium and lead. Is that evidence of decay?** Yes. Uranium decays into lead through a chain, so lead in old rock is partly radiogenic.

## What to take away

Radioactive decay is a random process at the level of the single atom
and a precise law at the level of a sample. The half-life is the
number: after each one, half of what remained is gone. And because the
protons change, decay is also a change of element — which is what makes
it a dating tool and what makes it a hazard.
