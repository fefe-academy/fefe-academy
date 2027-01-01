---
title: "From a Table to a Graph: The Best-Fit Line"
level: 2
subject: physics
unit: "A"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A table hides its secret and a graph shouts it. Learn to draw a good graph, to run a line through points that don't quite agree, and to read a law of nature from its slope."
---
You hang weights from a rubber band and write down how far it stretches. You end up with a table of twelve numbers. Can you see at a glance whether one of them is wrong? Can you guess what happens with a weight you never tried? With the table it's hard. Draw the same numbers as points, and both answers jump out at you.

## How do you draw a good graph?

Every experiment has one quantity that you change and one that answers.

- The **independent variable** is the one you choose. It goes on the horizontal axis.
- The **dependent variable** is the one you measure. It goes on the vertical axis.

Then follow four steps.

1. Write the quantity and its unit on each axis: "mass (g)", "stretch (cm)".
2. Choose a scale that is easy to read, so that the points fill most of the space. Equal steps must stand for equal amounts.
3. Mark each pair of values with a small cross.
4. Look at the pattern **before** you draw any line.

![Six crosses rising from left to right on a graph of stretch against mass. A straight line passes between them, and one cross lies far below the line.](/figures/bestfit.svg)

## Should the line touch every point?

No, and this is where most graphs go wrong. Joining the points one by one gives a zigzag, as if nature changed its mind between every two measurements. The zigzag is only your errors.

The **best-fit line** is a single smooth line that passes as close as possible to all of the points, with about as many above it as below. If the points follow a curve, draw one smooth curve.

If one point lies far from the rest, don't bend the line to please it. Such a point is called an **outlier**. Measure it again. Most of the time somebody misread the scale.

## What does the slope tell you?

When the points lie along a straight line, the two quantities are linked by the equation of a line:

$$
y = mx + b
$$

To find the slope $m$, choose two points **on the line**, far apart, and divide the rise by the run. Don't use two of your measurements, because each carries its own error.

**Example.** These are the results with a spring.

| Mass (g) | 0 | 50 | 100 | 150 | 200 |
| --- | --- | --- | --- | --- | --- |
| Length (cm) | 12.0 | 14.1 | 15.9 | 18.0 | 20.1 |

The best line passes through (0, 12.0) and (200, 20.0).

1. Slope: $m = \frac{20.0 - 12.0}{200 - 0} = 0.040$ cm/g.
2. Starting value: $b = 12.0$ cm.
3. Law: $L = 12.0 + 0.040\,M$, with $L$ in centimeters and $M$ in grams.

Both numbers mean something. The spring is 12 cm long with nothing on it, and every gram makes it 0.040 cm longer.

## How do you predict with a graph?

With the law in your hand, you can answer questions that you never measured.

- **Interpolation** is reading between your points. With 120 g, $L = 12.0 + 0.040 \times 120 = 16.8$ cm. This is safe.
- **Extrapolation** is reading beyond them. With 5 kg, the equation says 212 cm. The real spring would have turned into a straight wire long before that. This is a bet.

## What do other shapes mean?

| Shape of the graph | Relationship | Example |
| --- | --- | --- |
| straight line through the origin | directly proportional: double one, double the other | mass and volume of water |
| straight line that starts higher up | linear: grows at a steady rate | length of a spring and mass |
| curve that falls and flattens | may be inversely proportional: double one, halve the other | time for a trip and speed |
| curve that gets steeper | may depend on the square | distance of a falling stone and time |

So before you calculate anything, describe the shape in words. "It goes up steadily", "it goes up and then levels off", "it falls fast at first". Half of the physics is already in that sentence.

## Your turn

**You change the temperature and measure how much sugar dissolves. Which goes on the horizontal axis?** The temperature, because you choose it.

**Why don't you join the points one by one?** The zigzag would show your measuring errors and not the behavior of the thing you're studying.

**What should you do with a point that is far from the line?** Measure it again. Don't bend the line, and don't hide the point.

**What does the slope of a graph of mass against volume tell you?** How much mass each unit of volume has, which is the density.

**Which is safer, interpolation or extrapolation?** Interpolation, because it stays inside the range that you tested.

## What to take away

Put what you choose on the horizontal axis and what you measure on the vertical one. Draw a single smooth line close to all the points, and measure again any point that lies far away. In a straight line, the slope says how much one quantity changes for each unit of the other. Inside your range you can predict, but beyond it you're guessing.
