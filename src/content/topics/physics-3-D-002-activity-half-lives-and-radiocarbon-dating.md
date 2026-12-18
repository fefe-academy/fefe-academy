---
title: "Activity, Half-Lives and Radiocarbon Dating"
level: 3
subject: physics
unit: "D"
order: 2
status: "available"
updated: "2026-12-18"
video: null
duration: null
cover: "A gram of carbon-14 decays at 165 billion decays per second. The number is the activity, and it is how you date a piece of wood."
---
How does a sample of radioactive material decay? It does not decay all at once or at a steady rate: it decays faster when there is more of it, because there are more nuclei to decay.

That single fact — that the rate depends on how much is left — is
what makes the mathematics exponential, and what makes dating possible.

This lesson is about activity, the decay constant, half-life, and how a
piece of wood gets its age.

## What is the rate law for radioactive decay?

**Here is the law, in its compact form.** **A quantity is subject to
exponential decay if it decreases at a rate proportional to its current
value:**


$$
\frac{dN}{dt} = -\lambda N
$$


**The solution is:**


$$
N(t) = N_0 e^{-\lambda t}
$$


**where $N(t)$ is the quantity at time $t$, $N_0$ is the initial
quantity, and $\lambda$ is a positive rate called the exponential decay
constant, disintegration constant, rate constant, or transformation
constant.**

## What is activity and how is it measured?

**The number of decays per second is called the activity, and it
has its own unit.**

**The becquerel is the unit of radioactivity in the International System
of Units. One becquerel is defined as an activity of one per second, on
average, for aperiodic activity events referred to a radionuclide.**

**The activity of a sample is just the decay constant times the
number of nuclei:**


$$
A = \lambda N
$$


**That equation is worth reading carefully, because it contains a
common trap. Activity is proportional to the amount of material.** Double
the sample and you double the activity, even though the half-life — a
property of the isotope — is unchanged.

**There is an older unit still in use. The curie was originally
defined in 1910 and is equal to $3.7 \times 10^{10}$ s$^{-1}$, which was
the activity of one gram of radium-226.** One curie is 37 gigabecquerels.

## How are half-life and the decay constant related?

**The three parameters of a decay are related in one line:**


$$
t_{1/2} = \frac{\ln 2}{\lambda}, \qquad \tau = \frac{1}{\lambda}
$$


**where $t_{1/2}$ is the half-life, $\tau$ is the mean lifetime — the
average length of time an element remains in the set — and $\ln 2 \approx
0.693$.**

**The half-life is the number that gets quoted, because it is the
one you can say out loud without arithmetic. The half-lives of
radioactive isotopes range from nearly instantaneous to far longer than
the age of the universe.**

**Here is a list worth knowing, because they show the range:**

- **Carbon-14**: 5,700 ± 30 years (often rounded to 5,730).
- **Tritium (hydrogen-3)**: 12.32 years.
- **Iodine-131**: about eight days.
- **Cobalt-60**: 5.2714 years.
- **Radium-226**: 1,600 years.
- **Polonium-210**: 138.376 days.
- **Technetium-99**: 211,000 years.
- **Plutonium-239**: 24,500 years.
- **Uranium-238**: 4.463 billion years.
- **Thorium-232**: 14.0 billion years.
- **Potassium-40**: 1.248 billion years.

## How do you work through two decay examples?

**Now the arithmetic, and there are two ways to do it.**

**A sample has $N_0 = 8.0 \times 10^{20}$ nuclei of an isotope with a
half-life of 4.0 days. How many are left after 12 days?**

**Method one, by half-lives.** Twelve days is three half-lives, so
divide by two three times: $8.0 \times 10^{20} \to 4.0 \times 10^{20}
\to 2.0 \times 10^{20} \to 1.0 \times 10^{20}$. **Answer:
$1.0 \times 10^{20}$ nuclei.**

**Method two, by the exponential.** $\lambda = \ln 2/4.0 = 0.1733$ per
day, so:


$$
N = N_0 e^{-\lambda t} = 8.0 \times 10^{20} \times e^{-0.1733 \times 12} = 8.0 \times 10^{20} \times 0.125
$$


**Which is $1.0 \times 10^{20}$ again.** The second method is the
one you use when the time is not a whole number of half-lives, because
it does not care whether the arithmetic is tidy.

**A third version, which is the one for dating. Taking logarithms
of the decay law:**


$$
t = \frac{\ln(N_0/N)}{\lambda} = \frac{\ln(N_0/N)}{0.693}\,t_{1/2}
$$


**One more, because activity is the number a laboratory actually
measures.**

**What is the activity of 1.00 gram of carbon-14?**

**Step one, the number of nuclei.** The molar mass of carbon-14 is
about 14.0 g/mol, so one gram contains
$N = 6.022 \times 10^{23}/14.0 = 4.30 \times 10^{22}$ nuclei.

**Step two, the decay constant.** $t_{1/2} = 5700$ years, and a year is
$3.156 \times 10^7$ s, so $t_{1/2} = 1.80 \times 10^{11}$ s, and
$\lambda = 0.693/1.80 \times 10^{11} = 3.85 \times 10^{-12}$ s$^{-1}$.

**Step three, multiply.**


$$
A = \lambda N = 3.85 \times 10^{-12} \times 4.30 \times 10^{22} = 1.66 \times 10^{11}\ \text{s}^{-1}
$$


**About 166 billion decays per second, from a lump of carbon smaller
than a matchbox.** That is what makes carbon dating possible at
all: the sample is measurably radioactive from the moment it is
collected.

## How does radiocarbon dating work?

**The application that made the whole subject respectable.**

**Naturally occurring carbon-14 is created in the upper atmosphere when
cosmic rays collide with nitrogen-14, producing carbon-14 and a
proton.** Plants take it up through photosynthesis; animals acquire it by
eating the plants. **When the animal or plant dies, it stops exchanging
carbon with its environment, and thereafter the amount of carbon-14 it
contains begins to decrease as the carbon-14 undergoes radioactive
decay.**

**There are limits, and they are worth knowing precisely. The oldest
dates that can be reliably measured by this process date to approximately
50,000 years ago.** **There is a calibration curve, because the
amount of carbon-14 in the atmosphere has not been constant over
50,000 years.**

**There is a contamination problem with a sharp edge. Because the
time it takes to convert biological materials to fossil fuels is
substantially longer than the time it takes for their carbon-14 to decay
below detectable levels, fossil fuels contain almost no carbon-14.** 
burning coal and oil dilutes the atmospheric carbon-14, and this has
already affected the dating of recent samples.

**Willard Libby received the Nobel Prize in Chemistry for his work
in 1960.**

## Your turn

**A sample has a half-life of 8 hours. What fraction remains after 24
hours?** Three half-lives, so $1/8 = 12.5\%$.

**The decay constant of a nuclide is $2.31 \times 10^{-6}$ s$^{-1}$.
What is its half-life?** $t_{1/2} = 0.693/2.31 \times 10^{-6} = 3.0 \times
10^5$ s, about 3.5 days.

**A sample's activity is 640 Bq and the decay constant is $1.6 \times
10^{-6}$ s$^{-1}$. How many nuclei does it contain?** $N = A/\lambda =
640/1.6 \times 10^{-6} = 4.0 \times 10^8$.

**A bone sample has 20% of the carbon-14 of a living sample. How old
is it?** $N/N_0 = 0.20$, so $t = t_{1/2}\ln(5)/0.693 = 2.32
t_{1/2} = 2.32 \times 5730 \approx 13\,300$ years.

**Why can carbon-14 not be used to date an oil well?** Oil is
millions of years old, so its carbon-14 has decayed away entirely, and
any carbon-14 in the surrounding rock has been diluted by the
atmospheric change caused by burning fossil fuels.

## What to take away

Radioactive decay is exponential, because the rate is proportional to how
much is left: $N = N_0 e^{-\lambda t}$, with $t_{1/2} = \ln 2/\lambda$.
The activity is $\lambda N$, measured in becquerels, one per second.
That exponential law is what turns a measurement of how much is left
into an age, and it is why a gram of carbon-14 can be dated to about
50,000 years while uranium-238, with a half-life of 4.463 billion years,
dates the age of the Earth.
