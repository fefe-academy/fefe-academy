---
title: "How Bacteria Multiply: The Growth Curve"
level: 4
subject: biology
unit: "C"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Left alone with enough food, a single bacterium would outweigh the Earth in two days. Learn to calculate its growth, and why it never gets that far."
---
On the evening of a summer party, a bowl of potato salad was standing on a table in the sun. At 2 p.m., there were about 100 salmonella per gram in it, from a single spoon that had touched raw chicken. Nobody gets sick from so few. By 9 p.m., when the last hungry guests came back for more, nobody could smell, see or taste anything unusual. But now there were 200 million in each gram. The guests who had eaten early were fine. The late ones spent the next two days in the bathroom. Nothing had happened except doubling.

## Doubling

Bacteria divide in two (**binary fission**). Under the best conditions, *E. coli* does it every 20 minutes. This time is called the **generation time**.

**Example 1. The potato salad.** $N_0 = 100$ per gram, $g = 20$ min, $t = 7$ h = 420 min. That's $420/20 = 21$ doublings:

$$
N = 100\cdot 2^{21} = 2.1\cdot 10^{8}
$$

**Example 2. Finding the generation time.** In a flask, there are $2.0\cdot 10^4$ cells/mL at 9:00 and $1.28\cdot 10^6$ at noon.

1. Growth factor: $1.28\cdot 10^6/2.0\cdot 10^4 = 64$.
2. Number of doublings: $n = \log 64/\log 2 = 6$.
3. Generation time: $g = 180/6 = 30$ min.

**Example 3. Until it reaches the Earth's mass.** One cell weighs $10^{-12}$ g, the Earth $6\cdot 10^{27}$ g. The ratio's $6\cdot 10^{39}$, and $\log_2(6\cdot 10^{39}) = 132$ doublings. At 20 min each, that's 44 hours.

## Why that doesn't happen: the curve

![The logarithm of cell number against time with four phases marked: lag, a steep straight line of exponential growth, a flat stationary phase and a slow decline.](/figures/bacteria-curve.svg)

1. **Lag phase.** They arrive, unpack and make the enzymes they need. Their number stays the same.
2. **Exponential (log) phase.** Everyone's doubling. Antibiotics like penicillin work best here because they disturb the building of the wall.
3. **Stationary phase.** Food runs out, waste piles up. As many die as are born.
4. **Death phase.** The numbers fall, also exponentially. Some make **spores** and wait.

If you draw $\log N$, the exponential part becomes a **straight line**. Its slope gives you the growth rate. That's the trick: anything that grows exponentially turns into a line on a log scale, and you can read a line.

**Example 4.** With $g = 30$ min = 0.5 h: $\mu = 0.693/0.5 = 1.39$ per hour.

## Counting: you can't simply look

Nobody can count 100 million cells. So you thin them out.

**Example 5. The plate count.** You take 1 mL of the sample in 9 mL of water (1:10), then 1 mL of that in 9 mL again, and so on. From the sixth tube ($10^{-6}$), you spread 0.1 mL on a plate. The next day, there are 84 colonies. Each of them started from one cell.

$$
N = \frac{84}{0.1\cdot 10^{-6}} = 8.4\cdot 10^8 \text{ per mL}
$$

![Six test tubes in a row, each getting 1 mL from the one before into 9 mL of water. From the last one, 0.1 mL goes on a plate with 84 colonies.](/figures/serial-dilution.svg)

You only count plates with 30 to 300 colonies. Fewer depend too much on chance, and with more, they grow into one another.

## What they like

- **Temperature.** Most of the germs that make us sick like 37 °C best. In the refrigerator (4 °C), they grow very slowly, in the freezer not at all, but they don't die, either. Above 60 °C, they die.
- **Water.** Salt, sugar and drying take it away from them. That's why ham, jam and crackers keep.
- **pH.** Most like it neutral. Vinegar protects pickles.
- **Oxygen.** Some need it (**aerobes**), others die from it (**strict anaerobes**), and many don't mind either way.

**Example 6. Refrigerator or not?** In milk with 1,000 germs/mL, $g$ is 30 min at 25 °C and 10 h at 4 °C. After 10 hours on the table: $1{,}000\cdot 2^{20} = 1.05\cdot 10^9$. In the refrigerator: 2,000. Milk turns sour at about $10^7$.

## Turning it around: killing by numbers

Death is exponential as well. If heat kills 90% in the first three seconds, it doesn't kill the rest in the next three, only 90% of the rest. So you never quite get to zero. You just make it very unlikely that one's left. That's why food factories don't ask if something's sterile. They ask how many cans in a billion may contain a living spore.

**Pasteurizing** kills most of them: with the D value, the time in which 90% die.

## Your turn

**What's the generation time?** The time it takes for the number of bacteria to double.

**Why doesn't the number grow right away?** In the lag phase, the cells first have to adapt and make the enzymes they need.

**Why do we draw the logarithm of the number?** Then exponential growth becomes a straight line, and the slope gives the growth rate.

**What does one colony on a plate tell you?** That one living cell was there at the start.

**Does freezing kill bacteria?** Mostly not. It stops them from growing, and they go on after thawing.

## What to take away

Count the doublings, draw the logarithm, and never trust the potato salad after 9 p.m.
