---
title: "Equations and How to Solve Them"
level: 1
subject: maths
unit: "D"
order: 3
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "An equation is a claim that two things are equal, and solving one means finding the values that make the claim true. Here is how to do that without guessing."
---

How do you solve an equation? You find the value that makes its statement true. An expression is a rule written down. An **equation** is a claim that two expressions have the same value, and there is a symbol for that claim, the equals sign. $3x + 5 = 20$ is not a rule but a statement, and it is a statement that is true for exactly one value of $x$.

Solving an equation means finding that value. The great thing about equations is that there is a systematic way to do it that never requires guessing, and this lesson is entirely about that method.

## What is the balance idea?

The picture to hold in your head is a **balance**. $3x + 5 = 20$ is a balance with $3x + 5$ on one pan and 20 on the other, and you want to know what to put on the left so that the two sides weigh the same.

The rule that follows from the picture is the one that does all the work: **whatever you do to one side, do to the other**. You can add, subtract, multiply or divide both sides by the same number and the balance stays level. That is not a trick, it is a consequence of what equality means.

## What steps solve most equations?

The method has a shape. You gather the terms with the variable on one side, and you undo what has been done to the variable, and then you divide by the coefficient. "Undoing" means using the inverse operation: to undo adding 5, subtract 5, and to undo multiplying by 3, divide by 3.

### How do you solve a linear equation?

Solve $3x + 5 = 20$. Step one is to get the variable alone, and you subtract 5 from both sides, because that undoes the adding of 5.

$$
3x + 5 = 20 \quad \Rightarrow \quad 3x = 15
$$

Step two is to undo the multiplication by 3, so you divide both sides by 3.

$$
3x = 15 \quad \Rightarrow \quad x = 5
$$

You check by putting 5 back: $3 \times 5 + 5 = 15 + 5 = 20$, which is true.

### How do you solve with variables on both sides?

Now solve $5x - 3 = 2x + 9$. The $x$ terms are on both sides, so you gather them first, and you subtract $2x$ from both sides.

$$
5x - 3 - 2x = 9 \quad \Rightarrow \quad 3x - 3 = 9
$$

Then you add 3 to both sides, and divide by 3.

$$
3x = 12 \quad \Rightarrow \quad x = 4
$$

The check: $5 \times 4 - 3 = 17$ and $2 \times 4 + 9 = 17$, so it holds.

### How do you solve an equation with brackets?

Solve $2(x + 3) = 14$. The bracket is the first thing to deal with, because the 2 multiplies everything inside it.

$$
2(x+3) = 14 \quad \Rightarrow \quad 2x + 6 = 14 \quad \Rightarrow \quad 2x = 8 \quad \Rightarrow \quad x = 4
$$

You can also divide both sides by 2 first and get $x + 3 = 7$, which is shorter, and then subtract 3. Both routes give the same answer.

## Why does the method always work?

It is worth being explicit about why the method cannot fail, because this is the part that makes algebra a subject rather than a pile of tricks. An equation says two expressions have the same value. Applying the same operation to both of them changes both values in the same way, so they stay equal, so the solution set of the new equation is exactly the solution set of the old one. That is what makes every step safe, and it is why you can reverse anything you did.

The steps themselves are just the four operations in reverse order. If you built the equation by starting from a value and working backwards to a description of it, then solving it is retracing that path.

## How do you clear fractions?

Fractions are the one thing that stops the method being a single smooth sequence, because $x$ divided by 4 and $x$ divided by 6 are not the same thing, so you cannot simply add them.

### How do you solve an equation by clearing fractions?

Solve $\frac{x}{4} + \frac{x}{6} = 3$. The trick is to multiply every term by the lowest common multiple of the denominators, which here is 12, and 12 times $x$ over 4 is $3x$, and 12 times $x$ over 6 is $2x$, and 12 times 3 is 36.

$$
12 \times \frac{x}{4} + 12 \times \frac{x}{6} = 12 \times 3 \quad \Rightarrow \quad 3x + 2x = 36
$$

Then $5x = 36$, and $x = 7.2$.

## How are equations used in the world?

The point of all this machinery is that it lets you ask questions about the world that you could not answer by arithmetic alone. The recipe is always the same: write a rule in words, put it into symbols, and then solve.

### How do you solve a word problem?

A theater sells adult tickets for 12 dollars and child tickets for 7 dollars. On one evening 90 tickets were sold for a total of 810 dollars. How many of each were there?

Let $a$ be the number of adult tickets and $c$ the number of child tickets. There were 90 sold, so $a + c = 90$. The money came to 810, so $12a + 7c = 810$. You have two unknowns and two equations, and you solve them together. From the first, $c = 90 - a$, and substituting into the second gives $12a + 7(90 - a) = 810$, so $12a + 630 - 7a = 810$, so $5a = 180$, so $a = 36$, and then $c = 54$. The check: 36 adult tickets at 12 dollars is 432, and 54 child tickets at 7 dollars is 378, and 432 plus 378 is 810.

## Can an equation have no solution or too many?

Not every equation has exactly one answer. $2x + 1 = 2x + 5$ has no solution at all, because you can simplify it to $1 = 5$, which is false, and that means the two sides can never be equal. $x + x = 2x$ has every number as a solution, because it is true for all of them, and that is called an **identity**. The parallel with the balance picture is exact: if the two pans are the same weight to begin with, they stay level no matter what you add.

## Your turn

**Solve $7x - 9 = 26$.** Add 9 to both sides to get $7x = 35$, then divide by 7 to get $x = 5$.

**Solve $\frac{x}{3} + 4 = 10$.** Subtract 4 to get $\frac{x}{3} = 6$, then multiply by 3 to get $x = 18$.

**Why must you do the same thing to both sides of an equation?** Because an equation says two sides have equal value, so applying the same operation to both keeps them equal, while applying it to one side alone would break the equality.

**What happens when you solve an equation and get $0 = 3$?** The equation has no solution, because the original equation was false for every value of the variable.

**A number is 7 more than twice another. Their sum is 31. What are they?** Let the smaller be $x$, so $2x + 7 + x = 31$, which gives $3x = 24$ and $x = 8$, so the numbers are 8 and 23.

## What to take away

An equation claims two expressions are equal, and the balance picture tells you that whatever you do to one side you must do to the other. The method is always the same: gather the variable terms on one side, undo whatever was done to the variable, then divide by the coefficient. The final step, which people skip and should never skip, is to put your answer back and check that it works.
