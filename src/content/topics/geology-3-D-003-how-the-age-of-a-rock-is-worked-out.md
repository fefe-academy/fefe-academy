---
title: "How the Age of a Rock Is Worked Out"
level: 3
subject: geology
unit: "F"
order: 5
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Radioactive decay turns some rocks into clocks. Here is how the clock works, and how a measurement becomes an age."
---
How is the age of a rock worked out? Relative dating tells you which of
two rocks is older, but not whether a rock is 50 million years old or
500 million. For that you need a clock, and many rocks contain one.

The clock is radioactive decay, and people learned to read it in the
early 1900s.

## What is the idea behind radioactive dating?

Radioactive decay is a random process. Nobody can say when a particular
atom will decay, but every radioactive isotope has a characteristic
**half-life**, the time it takes for half the atoms in a sample to
decay.

Carbon-14 has a half-life of about 5,700 years. Uranium-238 has a
half-life of about 4.5 billion years, and uranium-235 about 700 million.

The half-life is a property of the nucleus. For the isotopes used in
dating, it doesn't change measurably with temperature, pressure or
chemistry, and that is what makes the decay a reliable clock.

The clock starts when the system is **closed**, which means that no
parent or daughter atoms can get in or out any more. A mineral usually
closes when it cools below a certain temperature.

That is why metamorphic rock is hard to date. Heat can open the system
again and let daughter atoms escape, which resets the clock, often only
partly.

## What is the age equation for radioactive decay?

The mathematics is exponential decay, because the rate of decay is
proportional to the number of parent atoms left.

$$
N = N_0 e^{-\lambda t}
$$

$N$ is the number of parent atoms remaining, $N_0$ is the number present when the system closed, $t$ is the age, and $\lambda$ is the decay constant.

The decay constant is related to the half-life by

$$
\lambda = \frac{\ln 2}{T_{1/2}}
$$

Combining them and taking logarithms gives the working equation:

$$
t = \frac{1}{\lambda}\ln\left(\frac{N_0}{N}\right)
$$

$N_0$ can't be measured directly, because some of those atoms are gone.
The way around it is to count the daughter atoms. Each parent atom that
decayed has become one daughter atom, so $N_0 = N + D$, where $D$ is the
number of daughter atoms. This works best in a mineral that shuts the
daughter out when it forms. Zircon is the favorite, because its crystals
take in uranium and almost no lead.

## How do you calculate the age of a rock?

The numbers of parent and daughter atoms, fed into the decay equation,
give the age.

### How do you calculate a uranium-lead age?

Suppose you analyze a mineral and find 300 milligrams of uranium-238 and
100 milligrams of lead-206, the stable daughter that uranium-238 ends up
as.

The half-life of uranium-238 is $4.5 \times 10^9$ years, so the decay constant is

$$
\lambda = \frac{\ln 2}{4.5 \times 10^9} = \frac{0.6931}{4.5 \times 10^9} \approx 1.54 \times 10^{-10} \text{ yr}^{-1}
$$

Each uranium atom that decays ends up as one lead atom, so you have to
compare numbers of atoms and not milligrams. A uranium-238 atom is
heavier than a lead-206 atom, so 100 milligrams of lead came from
$100 \times 238/206 = 115.5$ milligrams of uranium. The mineral
therefore started with $300 + 115.5 = 415.5$ milligrams of uranium-238.

$$
\frac{N_0}{N} = \frac{415.5}{300} = 1.385
$$

The age is

$$
t = \frac{1}{1.54 \times 10^{-10}}\ln(1.385) = 6.49 \times 10^9 \times 0.3257 \approx 2.1 \times 10^9 \text{ years}
$$

The mineral is about 2.1 billion years old.

### How do you calculate a carbon-14 age?

Suppose a piece of charcoal contains 25 percent of the carbon-14 it had
when the tree died. The half-life is 5,700 years, so
$\lambda = 0.6931/5700 = 1.216 \times 10^{-4}$ per year.

$$
t = \frac{1}{1.216 \times 10^{-4}}\ln\left(\frac{1}{0.25}\right) = 8224 \times \ln(4) = 8224 \times 1.386
$$

That is about 11,400 years.

There is a shortcut here. One quarter of the carbon-14 is left, so two
half-lives have passed, and two times 5,700 is also 11,400 years.

## How do you choose the dating method?

The choice of method depends mostly on what the rock is made of and on
how old it is likely to be.

**Carbon-14** works on things that were once alive, such as charcoal,
bone, shell and peat, up to about 50,000 years old. After that too
little of it is left to measure well. The amount of carbon-14 in the air
has changed over time, so the ages are corrected with tree rings and
other records of known age.

**Uranium-lead** works on zircon and a few other minerals, from about a
million years to the age of the Earth. The oldest crystals found on
Earth are zircons from Western Australia, about 4.4 billion years old.

**Potassium-argon** works on volcanic rocks, from about 100,000 years to
billions of years. Argon is a gas that escapes from melted rock, so the
clock starts when the lava turns solid.

**Rubidium-strontium** and **samarium-neodymium** fill other gaps. The
**lead-lead** method needs only the ratio of lead-207 to lead-206, and
Clair Patterson used it on meteorites in 1956 to measure the age of the
Earth.

Geologists like to have two clocks in the same sample. A zircon has them
built in, because uranium-238 turns into lead-206 while uranium-235
turns into lead-207 at a different rate. If the two ages agree, nothing
has leaked in or out.

A long half-life is good for old rocks and bad for young ones. In a
short time almost none of the parent decays, so there is too little of
the daughter to measure well.

## Your turn

**Why does a long half-life make it difficult to date a young sample?**
Very little of the parent decays in a short time, so there is very
little of the daughter to measure, and the result is uncertain.

**A sample retains 12.5 percent of its carbon-14, which has a half-life
of 5,700 years. How old is it?** 12.5 percent is one eighth, which means
that three half-lives have passed, and 3 times 5,700 is 17,100 years.

**A crystal has 200 million parent atoms and 300 million daughter atoms,
and it started with no daughter atoms. What is $N_0/N$?** Every daughter
atom was once a parent atom, so the crystal started with 500 million
parent atoms. That makes $N_0/N = 500/200 = 2.5$.

**Why is metamorphic rock hard to date directly?** Heat can open the
minerals so that daughter atoms escape. That resets the clock, often
only partly, so the age may record the heating and not the original
rock.

**How do the two uranium-lead clocks check each other?** Uranium-238
turns into lead-206 and uranium-235 turns into lead-207, at different
rates. If nothing has leaked in or out of the crystal, both clocks give
the same age.

## What to take away

Radiometric dating works because the half-life of an isotope stays the
same whatever happens to the rock, and because the clock starts when a
mineral closes. The mathematics is exponential decay,
$N = N_0 e^{-\lambda t}$, with $\lambda = \ln 2 / T_{1/2}$, and the
working equation is $t = \frac{1}{\lambda}\ln(N_0/N)$. $N_0$ is the
number of parent atoms that are left plus the number of daughter atoms,
so the daughter has to be counted in atoms and not in milligrams.
Carbon-14 dates things that were once alive, up to about 50,000 years
old, potassium-argon dates volcanic rocks, and uranium-lead dates the
oldest crystals. A long half-life suits old rocks, because little of the
daughter forms in a short time.
