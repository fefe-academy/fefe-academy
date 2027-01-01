---
title: "Radiometric Dating"
level: 4
subject: geology
unit: "G"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Atoms that go off like popcorn at a rate nobody can hurry or slow down. With them we know the age of a mummy, of a volcano and of the Earth. Learn to do the sums."
---
In 1956 Clair Patterson measured the lead in a meteorite, did the sums and got 4,550 million years: the age of the Earth. He was so nervous that he thought he was having a heart attack, and asked his mother to take him to the hospital. To get there he'd had to build the cleanest room in the world, because there was lead everywhere: in the air, in his hair, in the paint. It came from gasoline. He spent the next twenty years getting it banned. He won that one too.

## What's inside the clock?

Some atoms are **radioactive**: their nucleus falls apart and turns into another element. From the **parent** comes the **daughter**.

Which one will go next? Nobody knows. But if there are many, you can tell very precisely **how many** will. It's like popcorn: you don't know which kernel, but you do know the rhythm. And that rhythm doesn't depend on heat, pressure or time.

The **half-life**, $T$, is the time that it takes for **half** to go.

$$
N = N_0\left(\frac{1}{2}\right)^{t/T}
$$

| Half-lives | Parent | Daughter | D/P |
| --- | --- | --- | --- |
| 0 | 100% | 0 | 0 |
| 1 | 50 | 50 | 1 |
| 2 | 25 | 75 | 3 |
| 3 | 12.5 | 87.5 | 7 |
| 4 | 6.25 | 93.75 | 15 |

![Falling curve of the parent and rising curve of the daughter that cross at one half-life, with small drawings of an hourglass at each step.](/figures/decay-clock.svg)

**Problem 1.** A rock has 25% of the parent, with $T = 700$ million years. Two half-lives: 1,400 million.

**In between?** You need logarithms.

$$
t = \frac{T}{\ln 2}\,\ln\left(1 + \frac{D}{P}\right)
$$

**Problem 2.** Uranium-235 ($T = 704$ million years) and lead-207 with $\frac{D}{P} = 0.60$. $t = \frac{704}{0.693}\ln 1.60 = 477$ million years.

## Which clock for which job?

| Parent → daughter | Half-life | For |
| --- | --- | --- |
| $\mathrm{^{14}C}$ → $\mathrm{^{14}N}$ | 5,730 years | wood, bone, cloth: up to 50,000 years |
| $\mathrm{^{40}K}$ → $\mathrm{^{40}Ar}$ | 1,250 million | volcanic rock over 100,000 years |
| $\mathrm{^{235}U}$ → $\mathrm{^{207}Pb}$ | 704 million | zircons |
| $\mathrm{^{238}U}$ → $\mathrm{^{206}Pb}$ | 4,470 million | zircons, the oldest rocks |
| $\mathrm{^{87}Rb}$ → $\mathrm{^{87}Sr}$ | 49,000 million | very old rocks |

You choose a clock with a half-life that's similar to the age. To time an egg you don't use a calendar.

**Zircon** is the best watch there is. When it crystallizes, uranium goes in and lead is refused. All the lead there is inside was born there. And it carries two clocks at once, that have to agree. The oldest, from Australia, is 4,400 million years old.

**Carbon-14 works in another way.** It forms in the air because of cosmic rays. While you live, you eat it, and you've always got the same share. When you die, no more comes in. Here we don't measure the daughter but **how much is left**.

$$
t = \frac{5{,}730}{\ln 2}\,\ln\frac{A_0}{A}
$$

**Problem 3.** A tool handle gives 7.5 decays per minute and gram, against 13.6. $8{,}267 \times \ln 1.813 = 4{,}920$ years.

The amount in the air has changed a little, so it's corrected with tree rings.

## What exactly do you date?

**The moment when the clock closed.** In an igneous rock, when it crystallized. In a metamorphic one, when it was heated and reset. In a **sedimentary** one, careful! The grains are older than the rock. A beach today has sand of 500 million years.

So how is a dinosaur dated? With **sandwiches**. A layer of ash below (68 million) and another above (66): the dinosaur, in between.

**When does it fail?** If daughter was there at the start, if some has come in or escaped (argon escapes when it's heated), or if the sample is dirty. That's why they repeat it with several minerals and several methods. When three clocks that work in different ways agree, it's hard for all three to be wrong.

## Your turn

**What is the half-life of a radioactive element?** The time it takes for half of its atoms to turn into another element.

**Why can't carbon-14 be used to date a dinosaur?** After about 50,000 years there's too little left to measure, and dinosaurs died out 66 million years ago.

**Why is zircon so good for dating?** When it forms it takes in uranium but no lead, so all the lead it has comes from the decay.

**What does the age of a grain of sand in a sandstone tell you?** The age of the rock that the grain came from, which is older than the sandstone.

**How is a layer with fossils dated if it can't be measured directly?** By dating layers of volcanic ash just below and just above it.

## What to take away

Radioactive atoms decay at a fixed rate. In each half-life half of them go, and the ratio of daughter to parent gives the age. Uranium in zircons dates the oldest rocks, potassium the volcanic ones, and carbon-14, what lived in the last 50,000 years. What's dated is the moment when the mineral formed or was reset. Sedimentary rocks are dated by the ash around them. Several methods that agree give confidence.
