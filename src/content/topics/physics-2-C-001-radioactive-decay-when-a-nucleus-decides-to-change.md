---
title: "Radioactive Decay: When a Nucleus Decides to Change"
level: 2
subject: physics
unit: "I"
order: 1
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "You can never predict when a single atom will decay. You can predict, exactly, how long it takes for half of them to go."
---
What makes radioactive decay random yet predictable? **You cannot
predict when any particular atom will decay.** You can predict,
precisely, how long it takes for half of a large number of them to
decay. That is a strange fact, and it is worth sitting with before any
arithmetic.

This lesson is about radioactive decay, and about what it means for something
random to be predictable.

## What is radioactive decay?

**Radioactive decay is the process by which an unstable atomic
nucleus loses energy by radiation.** A material full of unstable
nuclei is considered radioactive.

**Three of the most common types of decay are alpha, beta, and gamma
decay.** The weak force is responsible for beta decay, and the other
two are governed by the electromagnetic and nuclear forces.

**There are names for the two ends of the process.** **The
decaying nucleus is the parent radionuclide (or parent radioisotope)**,
and the process produces at least one daughter nuclide. Except for
gamma decay or internal conversion from a nuclear excited state, the
decay is a nuclear transmutation resulting in a daughter with a
different number of protons or neutrons (or both). When the protons
change, a different element is created.

**Radioactive decay can turn one element into another, which no chemical
reaction can do.** A uranium atom decays and the daughter is thorium,
because the change happens inside the nucleus.

## Why is radioactive decay random?

**Radioactive decay is a random process at the level of single
atoms.** According to quantum theory, it is impossible to predict
when a particular atom will decay, however long it has existed.

**This is not a failure of measurement.** It is not that we do
not know enough. The nucleus simply has no clock inside it that says
when.

**Yet, for a significant number of identical atoms, the decay rate
can be expressed as a decay constant or a half-life.**

**Here is the resolution: the randomness is in the individual case and
the law is in the collective.** You cannot say which atom will go next,
and you can say with great precision how many will have decayed by a
given time.

## What is a half-life?

The half-life makes this usable.

**The half-life is the time it takes for half of the nuclei in a
sample to decay.** After one half-life half remain, after two a
quarter, after three an eighth.

**The half-lives of radioactive isotopes have a huge range: from
nearly instantaneous to far longer than the age of the universe.**

**The arithmetic is always the same, and it always starts from a
half.** Wait one half-life and you have half left, wait a second and
you have a quarter.

**This is how you date things.** You measure how much is left, work back
through the half-lives, and that is the age. **Carbon-14 has a half-life
of about 5,700 years, which is why it can date wood a few thousand years
old but not the oil in an oil well, which is millions of years old.**

The same law can be written as one smooth formula, and it is the one
to use when the time is not a whole half-life:

$$
N = N_0 e^{-\lambda t}
$$

$N$ is the number of atoms left, $N_0$ the number you started with, $t$
the time passed, and $\lambda$ the decay constant, which is large when
the half-life is short:

$$
A = \lambda N, \qquad t_{1/2} = \frac{\ln 2}{\lambda}
$$

$A$ is the activity, the number of decays each second.

### How do you work through a half-life example?

A sample contains 800 atoms of a radioactive isotope whose half-life
is 10 days. How many are left after 30 days, and what is the activity
of the sample then?

*Step one, find the question:* the number of atoms left, and the activity
in decays per day.

*Step two, the givens:* 800 atoms at the start, a half-life of 10 days,
and 30 days.

*Step three, the formulas:* each half-life halves the number, and
$\lambda = \ln 2/t_{1/2}$, where $\ln 2$ is 0.693.

*Step four, substitute:* 30 days is three half-lives, so the number left
is $800 \times (1/2)^3 = 100$ atoms. $\lambda = 0.693/10 = 0.0693$
per day, so $A = 0.0693 \times 100 = 6.93$ decays a day.

*Step five, the check:* the activity is 8 times smaller than at the
start, because it fell by the same factor as the number of atoms, and
800 atoms at 0.0693 per day is 55 decays a day at the start.

## Does half-life say anything about a single atom?

It does not, because each nucleus decays on its own schedule, and
the half-life is a statement about the crowd and not about any member
of it. You cannot tell from outside which atoms are about to go.
It describes a large sample well and a single atom badly, and
the way to measure it is to watch a lot of atoms at once.

## Where does radioactivity come from?

There is a second reason to know about this, with nothing to do with
dating.

**There are 28 naturally occurring chemical elements on Earth that
are radioactive, consisting of 35 radionuclides (seven elements have two
different radionuclides each) that date from before the formation of the
Solar System.** These 35 are the primordial radionuclides.

**Well-known examples are uranium and thorium, and also naturally
occurring long-lived radioisotopes such as potassium-40.**

**The radioactivity is all around you and has always been there.** A
tiny fraction of the potassium in your muscles is decaying right now.
Bananas contain potassium too, so they are slightly radioactive, and
that is where the informal "banana equivalent dose" comes from.

**Uranium-238, uranium-235 and thorium-232 each sit at the top of a long
decay chain**, so the decay of a uranium atom is not the end of the
story: it leads through a chain of daughters, each with its own
half-life, ending in stable lead.

## What are background radiation and dose?

Every living thing is being irradiated all the time, by cosmic rays,
by radon gas coming out of the ground, and by the potassium in its own
body.

Dose depends on the energy absorbed by the mass of tissue that takes
it, so the same activity in a small mass does more harm than in a large
one.

The units keep that straight. The activity is counted in becquerels, and
one becquerel is one decay per second. The energy absorbed by each
kilogram of tissue is given in grays, and the likely harm in sieverts.
Only the last one says how bad something is.

## Your turn

**A sample has 800 atoms of a substance with a half-life of 4 days. How many are left after 12 days?** Three half-lives: 800 → 400 → 200 → 100. **100 atoms.**

**Why can carbon-14 date old wood when uranium-238 cannot?** Carbon-14's
half-life is about 5,700 years, so a measurable share of it disappears
over a few thousand years. Uranium-238's is about 4.5 billion years, so
over the same time almost none of it decays and there is nothing to
measure. Uranium is the clock for rocks.

**A bone has 25% of the carbon-14 it had when the animal died. How long has it been?** Two half-lives: 100% → 50% → 25%. **About 11,400 years.**

**Why does alpha or beta decay change the element?** Because the number
of protons in the nucleus changes, and the number of protons is what
defines the element.

**A rock contains uranium and lead. Is that evidence of decay?** Yes, in
part. Uranium decays into lead through a chain, so some of the lead in
an old rock was made that way. Some may have been there from the start,
and the mix of lead isotopes tells the two apart.

## What to take away

Radioactive decay is a random process at the level of the single atom
and a precise law at the level of a sample. The half-life is the number:
after each one, half of what remained is gone. That steady law is what
makes decay a dating tool. When the number of protons changes, the atom
becomes a different element.
