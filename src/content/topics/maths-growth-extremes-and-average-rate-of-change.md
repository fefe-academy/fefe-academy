---
title: "Growth, Extremes and Average Rate of Change"
level: 3
subject: maths
unit: "H"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Read a graph like a hiker reads a mountain: where it goes up, where it goes down, where the peaks are, and how steep it is on average between two points."
---
Two hikers look at the same picture of a trail. "It goes from 800 meters to 1,700 meters," says one of them, "so we'll climb 900 meters." The other one looks more closely. She sees that the trail climbs to 1,500, falls back to 1,100, and then climbs to 1,700. That's 1,300 meters of climbing. They had the same graph, and only one of them had read it.

## Up and down

A function is **increasing** on an interval if a larger $x$ always gives a larger $y$. It's **decreasing** if a larger $x$ gives a smaller $y$. And it's **constant** if nothing changes. You always read a graph from left to right, just like a sentence.

![The height of a trail over the distance. It climbs to a peak at 3 kilometers, falls to a dip at 5 kilometers and climbs again. The rising parts are green and the falling part is pink.](/figures/hikegraph.svg)

**Example 1.** The trail: increasing on $(0, 3)$, decreasing on $(3, 5)$, increasing on $(5, 8)$. You give the intervals on the **x-axis**, and not the heights. At the peak itself, it's neither.

- A **local maximum** is a point that's higher than all its neighbors. It doesn't have to be the highest of all.
- A **local minimum** is a point that's lower than all its neighbors.
- The **absolute** maximum or minimum is the highest or the lowest point of the whole graph.

**Example 2.** On the trail, the local maximum's at $x = 3$, with a height of 1,500 m. The absolute maximum's the end, at $x = 8$ with 1,700 m. So look at the ends as well! They're often higher than every peak in between. And when somebody asks "what's the maximum?", they want the $y$. When they ask "where is it?", they want the $x$.

## Without a graph

**Example 3.** $f(x) = x^2 - 6x + 5$. The vertex is at $x = 3$, and the parabola opens upward. So it decreases on $(-\infty, 3)$, increases on $(3, +\infty)$, and its minimum's $f(3) = -4$.

**Example 4.** To prove that $f(x) = x^3$ always increases, take two numbers $a < b$. $b^3 - a^3 = (b - a)(b^2 + ab + a^2)$. The first factor's positive, and the second is, too. So $b^3 > a^3$, for every pair. One picture would've shown it, but a picture only shows a small part of the graph.

**Example 5.** A table can fool you. $f(0) = 1$, $f(1) = 3$, $f(2) = 5$. Is it increasing? At those three points, yes. But in between, it could go up and down ten times. You only know it if you know the formula, or if you know where the thing comes from.

## How fast on average?

From $x = a$ to $x = b$, the function changes by $f(b) - f(a)$. Divide that by how long it took:

$$
\text{average rate of change} = \frac{f(b) - f(a)}{b - a}
$$

It's the **slope of the straight line** through the two points. That line's called a **secant**.

![A curve with two marked points and the straight line through them. The horizontal step is b minus a and the vertical step is f of b minus f of a.](/figures/secantline.svg)

**Example 6.** A plant's 4 cm high on day 2 and 25 cm on day 9. $\frac{25 - 4}{9 - 2} = 3$ cm per day. The unit's always "$y$ per $x$".

**Example 7.** $f(x) = x^2$:

| From | To | Rate |
| --- | --- | --- |
| 0 | 2 | $\frac{4 - 0}{2} = 2$ |
| 2 | 4 | $\frac{16 - 4}{2} = 6$ |
| 4 | 6 | $\frac{36 - 16}{2} = 10$ |
| −3 | 3 | $\frac{9 - 9}{6} = 0$ |

It gets steeper and steeper. And look at the last row! The rate's zero, although the function went down and up again. An average only sees the start and the end, and what happens in between, it never notices. A positive rate doesn't mean, either, that the function's been increasing all the time.

**Example 8.** For a straight line, the rate's the same everywhere. It's the slope. That's what makes a line a line.

**Example 9.** You drive 150 km in 2 hours. Your average rate's 75 km/h. At the police station, they tell you that you were driving at 130 at 15:42. "Impossible," you say, "I only did 75." Both of you are right, because the officer's talking about the rate at one **moment**. To get that one, you'd have to let $b$ come closer and closer to $a$. You'll do exactly that very soon.

**Example 10.** Costs: 100 pieces cost 900, and 101 pieces cost 904. The rate from 100 to 101 is 4 per piece. The average price of a piece, though, is 9. People in business mix up these two all the time. The next piece costs 4, and that's the number that counts if you're thinking about making one more.

## Your turn

**On which axis do you read the interval where a function increases?** On the x-axis.

**What's the difference between a local and an absolute maximum?** A local one is higher than its neighbors, and the absolute one is the highest point of all.

**$f(1) = 5$, $f(4) = 11$. What's the average rate of change?** $\frac{6}{3} = 2$.

**The average rate from 0 to 10 is zero. Was the function constant?** Not necessarily. It only has the same value at the start and at the end.

**What's the average rate of change on the graph?** The slope of the straight line through the two points.

## What to take away

Read from left to right: green where it rises, pink where it falls, with peaks and dips in between. The average rate of change is the slope of the line through two points.
