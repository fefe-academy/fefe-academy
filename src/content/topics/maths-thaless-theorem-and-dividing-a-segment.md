---
title: "Thales's Theorem and Dividing a Segment"
level: 2
subject: maths
unit: "I"
order: 4
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Parallel lines cut two roads into pieces with the same proportion. Use it to divide any length into equal parts, and to find lengths you can't reach."
---
You've got a strip of paper that's 17 cm long, and you want to divide it into 7 equal parts. $17 \div 7 = 2.428571\dots$ Good luck with your ruler. But there's a trick more than two thousand years old that does it exactly, without calculating anything at all. All you need is a sheet of lined paper.

## Parallel lines share fairly

Draw two straight roads that start from the same point, and cut both of them with parallel lines. Then the pieces on one road are in the same proportion as the pieces on the other:

$$
\frac{OA}{OB} = \frac{OA'}{OB'} \qquad \frac{OA}{AB} = \frac{OA'}{A'B'}
$$

That's **Thales's theorem**. He lived in Miletus, in what's now Turkey, around 600 BC.

![Two rays from a point O, cut by two parallel lines. On the lower ray, the pieces are 4 and 6, and on the upper one 5 and 7.5.](/figures/thalesrays.svg)

**Example 1.** $OA = 4$, $AB = 6$ and $OA' = 5$. How long is $A'B'$? $\frac{4}{6} = \frac{5}{x}$, so $4x = 30$ and $x = 7.5$.

And the parallel pieces themselves? They grow with the distance from $O$:

$$
\frac{AA'}{BB'} = \frac{OA}{OB}
$$

Be careful here. For those, you need the **whole** distance from $O$, not just the piece $AB$.

**Example 2.** In the same picture, $AA' = 3$. $OB = 4 + 6 = 10$. So $\frac{3}{BB'} = \frac{4}{10}$, and $BB' = 7.5$.

## Seven equal parts

Here's the trick with the strip. Call its ends $P$ and $Q$.

1. From $P$, draw any slanted line.
2. Open your compass to any size you like, and mark 7 equal steps on it.
3. Connect the last mark with $Q$.
4. Draw parallels to that line through all the other marks.

They cut $PQ$ into 7 parts, exactly equal. The steps on the slanted line are the same, so the pieces on the strip must be the same, too.

![A segment PQ with a slanted helper line from P. Seven equal steps are marked on the helper line. The last mark is joined to Q, and parallel lines through the other marks divide PQ into seven equal parts.](/figures/sevenparts.svg)

It's even easier with lined paper, because the parallels are already there. Lay the strip slantwise over the lines, so that it starts on one and ends exactly on the seventh line after it. Mark where the lines cross it. Done.

**Example 3.** To divide a 24 cm piece in the ratio 2 to 3, take $2 + 3 = 5$ equal parts of 4.8 cm: 9.6 cm and 14.4 cm. You find the point with the compass by making 5 steps and drawing just one parallel, through the second mark.

## In a triangle

Take a triangle $ABC$ and cut it with a line parallel to one side. That's the same picture, only without the long roads.

**Example 4.** In triangle $ABC$, $AB = 15$, $AC = 12$ and $BC = 10$. A line parallel to $BC$ meets $AB$ at $D$, with $AD = 9$, and $AC$ at $E$. $\frac{AE}{12} = \frac{9}{15}$, so $AE = 7.2$. And $DE = 10 \cdot \frac{9}{15} = 6$.

If $D$ and $E$ are in the **middle** of their sides, then $DE$ is parallel to $BC$ and exactly half as long. It's called the **midsegment**.

## Is it parallel?

The theorem works backward as well. If the proportions are equal, the lines are parallel.

**Example 5.** A shelf is held by two slanted beams from the same point. On the first, the holes are at 30 cm and 50 cm. On the second, they're at 36 cm and 60 cm. $\frac{30}{50} = 0.6$ and $\frac{36}{60} = 0.6$. So the two boards are parallel, and nothing's going to roll off.

## The width of a river

**Example 6.** You can't walk across a river with a tape measure. So look for a tree $T$ on the other bank, straight across from where you are, $A$. Walk 20 m along the bank to $B$. Now go back 8 m from the water. At $C$, you've got $A$ and the tree in one line, and at $D$, you've got $B$ and the tree in one line. Measure $CD$: 25 m. $CD$ is parallel to the bank, so with the width $w = TA$,

$$
\frac{TA}{TC} = \frac{AB}{CD}: \qquad \frac{w}{w + 8} = \frac{20}{25} = 0.8
$$

$w = 0.8w + 6.4$, $0.2w = 6.4$, $w = 32$ m. And you've kept your feet dry.

## Where it goes wrong

Nearly all mistakes here come from mixing up **piece** and **whole distance**. Along one road, you may compare the pieces with each other, $OA$ with $AB$. But as soon as the parallel lines themselves come into it, you have to start from $O$. So before you write down a fraction, put your finger on $O$ and ask: does this length start here? It's only one question, and it saves most of the points that people lose.

## Your turn

**What does Thales's theorem say?** Parallel lines cut two lines into pieces with the same proportions.

**OA = 3, AB = 9, OA' = 4. How long is A'B'?** 12. It's three times as long, just as on the other road.

**For the parallel pieces, which lengths do you compare?** The whole distances from the point where the two lines meet.

**How do you divide a segment into 5 equal parts?** Draw a slanted line with 5 equal steps, join its end to the end of the segment, and draw parallels.

**How long is the midsegment of a triangle with a side of 14 cm?** 7 cm. It's half of the side it's parallel to.

## What to take away

Parallel lines cut two roads into proportional pieces: OA/AB = OA'/A'B'. The parallel pieces grow with the whole distance from the meeting point. Use it to divide segments exactly, and to find lengths across rivers.
