---
title: "How the Age of a Rock Is Worked Out"
level: 3
subject: geology
unit: "D"
order: 3
status: "available"
updated: "2026-12-18"
video: null
duration: null
cover: "Radiometric dating turns a rock into a clock. Here is the physics of the clock, and how the number is calculated from a measurement."
---
How is the age of a rock worked out? Relative dating tells which of two rocks is older, but it does not tell whether that rock is 50 million years old or 500 million, and for a long time that was the limit of what geology could do.

Then somebody worked out that the rock itself is the clock.

## What is the idea behind radioactive dating?

Radioactive decay is a random process, and every radioactive isotope has a characteristic **half-life**, the time it takes for half the atoms in a sample to decay.

Carbon-14 has a half-life of 5,730 years. Uranium-238 has a half-life of about 4.5 billion years, and uranium-235 about 700 million.

The crucial point is that the half-life is a property of the nucleus and nothing else. It does not depend on the temperature, the pressure, the chemical environment or the state of the sample. That is what makes it a clock rather than a trend.

The second crucial point is that the clock starts when the system is **closed**, that is, when the parent and daughter elements are separated from any reservoir that could add or remove either.

This is why dating a metamorphosed rock is hard: metamorphism opens the system and resets the clock, often partially.

## What is the age equation for radioactive decay?

The mathematics is exponential decay, and it comes from the fact that the rate of decay is proportional to the number of parent atoms left.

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

$N_0$ is the tricky one. For a simple system you know it: a mineral crystallizes with a certain amount of radium in it and none of the daughter radon, and you can work out how much radium there should be for the amount of uranium present.

## How do you calculate the age of a rock?

Here is the calculation in full.

### How do you work through the uranium-lead calculation?

Suppose you analyze a sample and find 300 milligrams of uranium-238 remaining and 100 milligrams of lead-206, the daughter product.

The half-life of uranium-238 is $4.5 \times 10^9$ years, so the decay constant is

$$
\lambda = \frac{\ln 2}{4.5 \times 10^9} = \frac{0.6931}{4.5 \times 10^9} \approx 1.54 \times 10^{-10} \text{ yr}^{-1}
$$

For every atom of uranium that decays, one atom of lead is created, so the amount of daughter produced is the amount of parent that was lost. If there are still 300 milligrams of uranium and there are 100 milligrams of lead, then the amount of uranium that has decayed is 100 milligrams, and the original amount was 300 plus 100, which is 400 milligrams.

$$
\frac{N_0}{N} = \frac{400}{300} = 1.333
$$

The age is

$$
t = \frac{1}{1.54 \times 10^{-10}}\ln(1.333) = 6.49 \times 10^9 \times 0.2877 \approx 1.87 \times 10^9 \text{ years}
$$

The rock is about 1.9 billion years old.

### How do you calculate the carbon-14 age?

Now the case people actually meet, and it is the same arithmetic with different numbers.

Suppose a sample of charcoal contains 25 percent of the carbon-14 it had when the tree died. The half-life is 5,730 years, so $\lambda = 0.6931/5730 = 1.209 \times 10^{-4}$ per year.

$$
t = \frac{1}{1.209 \times 10^{-4}}\ln\left(\frac{1}{0.25}\right) = 8271 \times \ln(4) = 8271 \times 1.386
$$

That is about 11,470 years.

The shortcut is simpler: 25 percent remaining means one quarter, and one quarter is two half-lives, so the age is two times 5,730, which is 11,460 years. The two methods agree.

## How do you choose the dating method?

The choice of isotope is a matter of the time scale you are working on.

**Carbon-14** works on organic material up to about 60,000 years, and after that so little remains that accurate dating is no longer possible. It works on anything that was once alive: charcoal, bone, shell, peat.

**Uranium-lead** works on igneous rocks and on zircons, and on the oldest known terrestrial material, at 4.4 billion years.

**Potassium-argon** works on volcanic rocks and on minerals that trap argon when they crystallize, and it is good from about 100,000 years to billions of years.

**Rubidium-strontium**, **samarium-neodymium** and **lead-lead** fill other gaps, and there is a whole menu.

The choice that actually gets made in practice is usually between the radiometric method that suits the material and the question being asked.

The precision of a dating method depends on the half-life of the isotope, and a long half-life is good for old rocks and bad for young ones, because with a long half-life the amount of daughter produced in a short interval is tiny and hard to measure.

## Your turn

**Why does a long half-life make dating a young sample difficult?** Because very little of the parent decays in a short time, so very little daughter is produced, and the measurement is correspondingly uncertain.

**A sample retains 12.5 percent of its carbon-14. How old is it?** One-eighth is three half-lives, so 3 times 5,730, which is 17,190 years.

**A sample has 200 milligrams of parent left and 300 milligrams of daughter. What is the original amount of parent, and what is the age ratio?** The original amount was 500 milligrams, so $N_0/N = 500/200 = 2.5$.

**Why is metamorphic rock hard to date directly?** Because metamorphism heats the rock and opens the chemical system, so the radiogenic daughter can escape or be added, which resets the clock.

**How does the lead-lead method provide a cross-check on uranium-lead dating?** The same sample provides two independent clocks, one from uranium-235 to lead-207 and one from uranium-238 to lead-206, and they should agree.

## What to take away

Radiometric dating works because the half-life is a property of the nucleus alone and is unaffected by temperature, pressure or chemical environment, and because the clock starts when the system closes. The mathematics is exponential decay, $N = N_0 e^{-\lambda t}$, with $\lambda = \ln 2 / T_{1/2}$, and the working equation is $t = \frac{1}{\lambda}\ln(N_0/N)$. Worked through on a uranium-lead sample with 300 milligrams of parent and 100 of daughter, the age comes out at about 1.9 billion years. The method is chosen for the time scale: carbon-14 for organic material up to about 60,000 years, potassium-argon for volcanic rocks, uranium-lead for the oldest material. A long half-life is good for old rocks and bad for young ones, because little daughter is produced in a short interval.
