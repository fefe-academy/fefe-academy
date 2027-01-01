---
title: "Optimization in the Real World"
level: 5
subject: maths
unit: "E"
order: 6
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Cost, time, profit and risk. Learn to build the function from a story, to handle whole numbers and limits, and to say what the answer means."
---
A bakery sells 200 loaves a day at \$3. It knows from experience that every ten cents more cost it five customers. Should it raise the price? At \$3.10, it earns \$604.50 instead of \$600. So yes! At \$6, it would sell 50 loaves and earn \$300. So no! Between the two, there's a price at which the box is fullest in the evening. The owner could look for it by trying for a year. You need four minutes.

## Building the function

**Example 1.** The bakery. $x$ = number of 10-cent raises. Price: $3 + 0.1x$. Loaves: $200 - 5x$. Income: $I = (3 + 0.1x)(200 - 5x) = 600 + 5x - 0.5x^2$. $I' = 5 - x = 0$: $x = 5$. Price \$3.50, 175 loaves, \$612.50.

But each loaf costs \$1.20 to make. So look at the **profit**: $P = (1.80 + 0.1x)(200 - 5x) = 360 + 11x - 0.5x^2$: $x = 11$: price \$4.10, 145 loaves, profit \$420.50. That's a different answer. Read carefully whether they want the income or the profit.

![A hill-shaped curve of the profit against the price. The peak is marked, and on both sides the profit falls.](/figures/pricehill.svg)

## Time

**Example 2.** You're in a boat, 3 km from a straight beach, and want to get to a café 5 km along the shore. You row at 4 km/h and walk at 6 km/h. If you land $x$ km from the closest point: $T = \frac{\sqrt{9 + x^2}}4 + \frac{5 - x}6$. $T' = \frac x{4\sqrt{9 + x^2}} - \frac16 = 0$: $6x = 4\sqrt{9 + x^2}$, $20x^2 = 144$: $x = 2.68$ km. $T = 1.39$ h. Straight across the water, it'd be 1.46 h.

**Look at the limits.** If the café were only 2 km away, 2.68 wouldn't be allowed. Then the best way would be at the end of the interval: row straight to it. The derivative doesn't know anything about cafés.

**Example 3.** A truck uses $\left(8 + \frac{v^2}{200}\right)$ liters per hour at a speed of $v$ km/h, fuel costs \$1.50 per liter and the driver earns \$30 an hour. What's the cheapest speed for 300 km? Cost per hour: $42 + 0.0075v^2$. Hours: $\frac{300}v$. $C = \frac{12{,}600}v + 2.25v$. $C' = 0$: $v^2 = 5600$: $v = 74.8$ km/h. $C = \text{\textdollar}337$. Without the driver, it'd be 40 km/h. Time is money, and here you can see how much.

## Material and cost

**Example 4.** A box with a square base and no lid should hold 4 m³. The bottom costs \$20 per square meter, the sides cost \$10. $h = \frac4{x^2}$: $C = 20x^2 + 40xh = 20x^2 + \frac{160}x$. $C' = 40x - \frac{160}{x^2} = 0$: $x = \sqrt[3]4 = 1.59$ m, $h = 1.59$ m, $C = \text{\textdollar}151$.

There's a pattern here. In functions like $ax^2 + \frac bx$ or $ax + \frac bx$, one part grows and the other one shrinks. For $ax + \frac bx$, they're **equal** at the best point: $x = \sqrt{\frac ba}$. In Example 3: $12{,}600/74.8 = 168.4$ and $2.25\cdot74.8 = 168.4$ ✓. That's a quick check.

**Example 5.** A store sells 1,200 lamps a year. Each delivery costs \$60, and storing a lamp for a year costs \$4. How many lamps per delivery? On average, half a delivery is in storage: $C(q) = 60\cdot\frac{1200}q + 4\cdot\frac q2 = \frac{72{,}000}q + 2q$: $q = \sqrt{36{,}000} = 189.7$. Say 190, or 200, six deliveries: \$760 against \$758.95. Near the minimum, the curve's so flat that you may round generously.

![A falling curve and a rising line, and their sum with a flat minimum above the point where the two cross.](/figures/twocosts.svg)

## Whole numbers

**Example 6.** If the variable is a number of people or trucks, calculate with real numbers, and then compare the two whole neighbors. A tour for 40 people costs \$50 each. For every person more, everybody pays \$0.80 less. Income: $(40 + x)(50 - 0.8x)$: $I' = 18 - 1.6x = 0$: $x = 11.25$. $x = 11$: $51\cdot41.20 = 2101.20$; $x = 12$: $52\cdot40.40 = 2100.80$. So 51 people.

## Medicine, light and statistics

**Example 7.** The concentration of a drug after $t$ hours is $c(t) = \frac{20t}{t^2 + 4}$ mg/L. $c' = \frac{20(4 - t^2)}{(t^2 + 4)^2} = 0$: $t = 2$, $c = 5$. It only works above 4 mg/L: $4t^2 - 20t + 16 = 0$: from $t = 1$ to $t = 4$. So the second pill should be taken before hour 4.

**Example 8.** You measure a length three times: 10.1, 10.4 and 10.3. Which value $m$ fits best, in the sense that $S(m) = (m - 10.1)^2 + (m - 10.4)^2 + (m - 10.3)^2$ is smallest? $S' = 2(3m - 30.8) = 0$: $m = 10.27$. It's the average! So now you know where the average comes from: it makes the sum of the squared errors as small as possible. The regression line works in the same way.

**Example 9.** Two lamps are 6 m apart, and one is 8 times as strong as the other. Where between them is it darkest? Brightness $\sim\frac8{x^2} + \frac1{(6 - x)^2}$. Derivative: $\frac{16}{x^3} = \frac2{(6 - x)^3}$: $\frac x{6 - x} = 2$: $x = 4$ m from the strong one.

## Saying what it means

"$x = 5$" isn't an answer. "The bakery should charge \$3.50, then it'll take in \$612.50 a day" is one. And then look at it with common sense: is the model still true there? If customers didn't just drift away but all ran off at \$4, no derivative would warn you. Every model is a story told by someone, and you've only solved the story.

## Your turn

**What's the difference between maximizing income and profit?** For the profit, you have to subtract the cost of what you sell, and the best price becomes higher.

**You get $x = 11.25$ people. What do you do?** Compare $x = 11$ and $x = 12$.

**For which $x > 0$ is $ax + \frac{b}{x}$ smallest?** For $x = \sqrt{\frac{b}{a}}$, where both parts are equally large.

**Why do you have to look at the ends of the interval?** The place where the derivative is zero may be outside of what's allowed, and then the best value is at an end.

**Which number makes the sum of the squared distances to the data smallest?** Their average.

## What to take away

Turn the story into a function of one variable, with its limits. Derivative zero, compare the ends, round to what's possible, and answer in a sentence with units.
