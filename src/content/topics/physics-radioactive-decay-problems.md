---
title: "Radioactive Decay Problems"
level: 5
subject: physics
unit: "J"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Half-lives, constants, activities and the age of a piece of wood. Work through decay with exponentials and logarithms until it comes without thinking."
---
In 1991 two hikers in the Alps found a man frozen in the ice. The police thought that he was a climber from a few years before. A few milligrams of his bone went to a laboratory, and the answer came back: he had died more than 5,000 years ago. No witness could have said that. The atoms of his body could, because they had been counting since the day of his death.

## What are the tools?

Each unstable nucleus has a fixed probability of decaying in each second, $\lambda$, the **decay constant**. It neither ages nor remembers. With many nuclei:

$$
\frac{dN}{dt} = -\lambda N \quad \Rightarrow \quad N = N_0e^{-\lambda t}
$$

**Half-life**, the time for half to be left. Put $N = \frac{N_0}{2}$:

$$
T_{1/2} = \frac{\ln 2}{\lambda} \qquad \tau = \frac{1}{\lambda}
$$

$\tau$ is the **mean life**, the average time that a nucleus lives. After $\tau$, 37% is left.

**Activity**, the number of decays per second, in **becquerels** (Bq):

$$
A = \lambda N = A_0e^{-\lambda t}
$$

The number of nuclei comes from the mass: $N = \frac{m}{M}N_A$, with $N_A = 6.022 \times 10^{23}$ mol⁻¹.

![A curve of the number of nuclei against time. After each half-life the height is halved. A tangent at the start cuts the time axis at the mean life.](/figures/decay.svg)

**Units.** In $e^{-\lambda t}$, $\lambda$ and $t$ may be in years, days or hours, provided both are the same. In $A = \lambda N$ for Bq, $\lambda$ must be in **s⁻¹**.

## Worked problems

**Problem 1.** Iodine-131 has a half-life of 8.02 days. A hospital receives 200 mg. (a) Find $\lambda$. (b) How much is left after 30 days? (c) When is only 1% left?

(a) $\lambda = \frac{0.693}{8.02} = 0.0864$ day⁻¹. (b) $200e^{-0.0864 \times 30} = 15$ mg. (c) $0.01 = e^{-0.0864t}$: $t = \frac{\ln 100}{0.0864} = 53$ days.

**Problem 2. Activity.** What activity do those 200 mg have at first? $N = \frac{0.200}{131} \times 6.022 \times 10^{23} = 9.19 \times 10^{20}$. $\lambda = \frac{0.0864}{86{,}400} = 1.00 \times 10^{-6}$ s⁻¹. $A = 9.2 \times 10^{14}$ Bq. Enormous. A treatment uses a few billion becquerels, about a microgram.

**Problem 3. Find the half-life.** A detector counts 4,800 decays per minute, and 5 hours later 1,150. $\lambda = \frac{\ln(4{,}800/1{,}150)}{5} = 0.286$ h⁻¹. $T_{1/2} = 2.43$ h.

A detector also counts the **background** of the room, from rocks, from the sky and from the air itself. If it were 50 per minute, you would first subtract it from both.

**Problem 4. Carbon-14.** While a plant is alive, it takes in carbon, and each gram gives 13.6 decays per minute. When it dies, it stops. The half-life is 5,730 years. A gram of carbon from a wooden boat gives 7.4. How old is it?

$t = \frac{T_{1/2}}{\ln 2}\ln\frac{A_0}{A} = 8{,}267\ln\frac{13.6}{7.4} = 5{,}030$ years.

It is useful up to about 50,000 years. After that, too little is left. For rocks we use uranium or potassium, with half-lives of billions of years. The result is then corrected with tree rings, because the amount of carbon-14 in the air has changed over time.

**Problem 5. The rock.** A mineral crystallized without lead. Today it has 3 atoms of lead-206 for every 7 of uranium-238 ($T_{1/2} = 4.47 \times 10^9$ years). Each lead atom was once uranium: $N_0 = 10$, $N = 7$. $t = \frac{4.47 \times 10^9}{0.693}\ln\frac{10}{7} = 2.3 \times 10^9$ years.

**Problem 6. A chain.** $^{238}_{92}$U becomes $^{206}_{82}$Pb with alpha and beta minus decays. How many of each? Only the alphas change $A$: $\frac{238 - 206}{4} = 8$. They would lower $Z$ by 16, to 76. To reach 82, 6 betas.

## Your turn

**What does the decay constant mean?** The probability that a nucleus decays in each unit of time. It is the same for a new nucleus and for an old one.

**What fraction of a sample is left after three half-lives?** An eighth, because each half-life leaves half of what there was.

**How is the activity of a sample related to its number of nuclei?** It is $\lambda N$. So it falls with time at the same rate as the number of nuclei.

**Why can't carbon-14 date a dinosaur?** They died more than 66 million years ago, thousands of half-lives. No carbon-14 from them is left to measure.

**In a chain of decays, how do you find how many alpha particles were emitted?** Divide the change of the mass number by 4, because beta decays don't change it.

## What to take away

Decay follows $N = N_0e^{-\lambda t}$, and the mass and the activity do the same. $\lambda = \ln 2/T_{1/2}$. For a time, take logarithms: $t = \frac{1}{\lambda}\ln\frac{N_0}{N}$. The activity is $\lambda N$, with $\lambda$ in s⁻¹ if you want becquerels, and $N$ comes from the mass and Avogadro's number. Keep the units of $\lambda$ and $t$ equal. In a chain, count the alphas with the mass number and then the betas with the atomic number.
