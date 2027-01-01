---
title: "When a Chart Tells Lies"
level: 1
subject: maths
unit: "R"
order: 7
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "A chart can contain only true numbers and still fool you completely. Learn the most popular tricks, from axes without a bottom to pictures that grow in two directions, and how to see through them in ten seconds."
---
"Sales have exploded!" says the headline, and next to it there's a bar that towers over its neighbor. You look at the numbers. Last year it was 100, this year it's 102. Nobody's lied. Every number is right. Still, for the rest of the day you'll remember that giant bar, and not the 2%. Charts speak to your eyes, and your eyes are faster than your head. People who want to sell you something know that.

## What happens if the axis has no bottom?

It's the most common trick by far. Bars should start at 0. If you cut off the bottom, small differences look huge.

![The same two numbers, 100 and 102, in two bar charts. On the left the axis starts at 99, and the second bar is three times as high. On the right it starts at 0, and both bars look nearly equal.](/figures/cutaxis.svg)

**Example 1.** Values of 100 and 102, with an axis that starts at 99. The bars are 1 and 3 units high. So the second one looks **three times** as big. In truth, it's 2% more.

With a **line** chart, it's different. There, it's often all right to cut off the bottom. A fever chart that starts at 0° would be useless, since 37° and 40° would lie nearly on the same line. But it should be marked clearly.

**Example 2.** You can also do the opposite. If somebody wants to **hide** a change, they make the axis much too long. From 100 to 130 is a rise of 30%. On an axis up to 1,000, you can hardly see it.

## What's wrong with pictures?

**Example 3.** A company has sold twice as many cars. Instead of a bar, it draws a car that's twice as **high**. But then it's twice as **long** as well, and covers **four** times the area. If it looks like a solid thing, you even think of eight times the volume. So a picture that should show a doubling screams out "four times as much". For a true picture, the second car would have to be only $\sqrt{2} \approx 1.41$ times as high. Or you draw two equal cars side by side.

**Example 4.** Pies in 3D, seen at an angle, are just as bad. The slices in front look bigger than those at the back, though they have the same percentage. There's no reason to draw a pie like that, except that it looks expensive, or that your product happens to be the slice in front.

## Which numbers are they not showing?

**Example 5.** *The piece that was picked.* The price of a stock has been falling for five years, with small ups and downs. Somebody shows you only the last three months, in which it rose a little. The line climbs. So always ask what happened **before**. Look at what's written at the left end of the axis.

**Example 6.** *Percent of what?* "The risk doubles!" From 1 in a million to 2 in a million, or from 10% to 20%? Both are a doubling. The first one needn't worry you, and the second one should. If you read a percentage, always look for the number behind it.

**Example 7.** *Adding up to more than 100.* A pie chart shows: 63% like pizza, 70% like ice cream, 60% like burgers. That's 193%! People were allowed to give several answers. Then a pie is the wrong chart. It may only be used if each person belongs to exactly one slice.

**Example 8.** *How many were asked?* "Three out of four dentists recommend it." Perhaps exactly four were asked. And perhaps they'd asked ten groups of four, and showed only the one that came out best.

## Does one thing cause the other?

Two lines climb together. In summer, more ice cream is sold, and more people drown. Does ice cream make you drown? Of course not. Both come from a third thing, the heat. People go swimming, and people eat ice cream.

**Example 9.** In towns with more fire engines, there are more fires. Should you get rid of the fire engines? Large towns have more of both. That two things go together is called **correlation**. That one makes the other happen is called a **cause**. A chart can only show you the first one. For the second, you have to think, or do an experiment.

**Example 10.** Two axes in one chart are dangerous as well, one on the left and one on the right. Since you can choose both scales freely, you can lay **any** two rising lines exactly on top of each other. So the number of swimming pools suddenly fits perfectly with the number of movies somebody has made.

## What should you check?

Ten seconds are enough.

1. Where does the **axis** begin? Are the steps equal?
2. What are the **units**? Percent of what?
3. How **many** were asked, and who were they?
4. Which **time** is shown, and what's missing?
5. Who made it, and what do they **want** from you?

And the same for your own charts. If you find yourself cutting off an axis because it "looks better", ask yourself what you're trying to hide.

## Your turn

**A bar chart begins at 50. What's the problem?** The lengths of the bars no longer match the numbers, so small differences look much too big.

**A picture is drawn twice as high to show a doubling. Why is that wrong?** It also gets twice as wide, so its area is four times as big, and that's what you see.

**Sales rise from 400 to 420. What percentage is that?** It's 5%, no matter how steep the line in the chart looks.

**Why can't "63%, 70% and 60%" be drawn as a pie?** They add up to 193%, so people could choose several things. A pie only works if the parts make exactly one whole.

**Two things rise together. What have you proved?** Only that they go together. One could cause the other, or a third thing could be behind both of them, or it could be chance.

## What to take away

True numbers can make a false picture. Look for axes that don't begin at zero, for pictures that grow in two directions, for time spans that were picked, and for percentages without a whole. And if two lines climb together, one still doesn't have to be the reason for the other.
