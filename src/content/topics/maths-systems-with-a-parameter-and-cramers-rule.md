---
title: "Systems with a Parameter and Cramer's Rule"
level: 5
subject: maths
unit: "B"
order: 5
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "One letter in the system, and everything may depend on it. Discuss all the cases, and solve the good ones with Cramer's rule."
---
A chemist can mix three solutions to obtain any product, unless one of the bottles has a certain concentration. For that single value the recipe fails, or it works in infinitely many ways. A system with a **parameter** is a whole family of systems in one. To discuss it is to find the special members of the family and say what happens to each.

## What is Cramer's rule?

If a system has as many equations as unknowns and $|A| \neq 0$, its only solution is

$$
x = \frac{|A_x|}{|A|} \qquad y = \frac{|A_y|}{|A|} \qquad z = \frac{|A_z|}{|A|}
$$

$A_x$ is the matrix $A$ with the column of $x$ replaced by the constants, and the others are built in the same way. Where does it come from? The system is $AX = B$, so $X = A^{-1}B$. If you write that product with cofactors, each entry is exactly one of these determinants.

It is perfect when the coefficients contain letters, or when you need only one of the unknowns. With plain numbers, elimination is usually faster.

## How do you discuss a system?

Follow the same script every time.

1. Calculate $|A|$ and find the values that make it zero.
2. For all the others, there is **one** solution.
3. For each special value, **write the system again** with the number in it, and compare the ranks.
4. Solve what they ask for.

### A complete example

$$
\begin{cases} mx + y + z = 1 \\ x + my + z = m \\ x + y + mz = m^2 \end{cases}
$$

**Step 1.** $|A| = (m + 2)(m - 1)^2$, which is zero for $m = -2$ and $m = 1$.

**Step 2.** If $m \neq -2$ and $m \neq 1$, both ranks are 3, and there is one solution.

**Step 3, $m = 1$.** The three equations become $x + y + z = 1$. Both ranks are 1, with 3 unknowns: infinitely many solutions with two parameters.

**Step 3, $m = -2$.**

$$
\left(\begin{array}{rrr|r} -2 & 1 & 1 & 1 \\ 1 & -2 & 1 & -2 \\ 1 & 1 & -2 & 4 \end{array}\right)
$$

Add the three rows: the left side gives $0, 0, 0$ and the right side gives 3. That says $0 = 3$. The rank of $A$ is 2 and that of $A^*$ is 3, so there is no solution.

**Step 4. Solve for $m = 2$.** $|A| = 4 \times 1 = 4$, and the constants are 1, 2, 4.

$$
x = \frac{1}{4}\begin{vmatrix} 1 & 1 & 1 \\ 2 & 2 & 1 \\ 4 & 1 & 2 \end{vmatrix} = -\frac{3}{4} \quad y = \frac{1}{4}\begin{vmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 4 & 2 \end{vmatrix} = \frac{1}{4} \quad z = \frac{1}{4}\begin{vmatrix} 2 & 1 & 1 \\ 1 & 2 & 2 \\ 1 & 1 & 4 \end{vmatrix} = \frac{9}{4}
$$

Check in the first equation: $-\frac{3}{2} + \frac{1}{4} + \frac{9}{4} = 1$.

## How does Cramer solve a system with infinitely many solutions?

Move the free unknown to the other side, and use Cramer with what remains. For $m = 1$, there is nothing to calculate: $y = \lambda$, $z = \mu$ and $x = 1 - \lambda - \mu$.

If the rank is 2, choose two equations and two unknowns with a nonzero minor. From $\begin{cases} 2x + y - z = 3 \\ x - y + 4z = 0 \end{cases}$, with $z = \lambda$:

$$
x = \frac{\begin{vmatrix} 3 + \lambda & 1 \\ -4\lambda & -1 \end{vmatrix}}{-3} = \frac{-3 + 3\lambda}{-3} = 1 - \lambda \qquad y = \frac{\begin{vmatrix} 2 & 3 + \lambda \\ 1 & -4\lambda \end{vmatrix}}{-3} = \frac{-9\lambda - 3}{-3} = 1 + 3\lambda
$$

## What traps does a parameter set?

**Dividing by it.** If you do $R_2 - \frac{1}{m}R_1$, you have assumed that $m \neq 0$. Either avoid it or study $m = 0$ separately.

**Parameters among the constants.** They don't affect $|A|$. If a second letter appears only on the right side, find first where $|A| = 0$ and then see, for those values, which constants make the ranks equal.

**Saying "infinitely many" too soon.** $|A| = 0$ means only that the solution isn't unique. It may be that there is none.

**Special values that seem to vanish.** If Cramer gives $x = \dfrac{(m - 1)(m + 3)}{(m - 1)(m + 2)}$, it simplifies to $\dfrac{m + 3}{m + 2}$. The formula now makes sense for $m = 1$, but the system still has to be studied apart for that value.

## Your turn

**When can you use Cramer's rule directly?** When the system has as many equations as unknowns and the determinant of the coefficients isn't zero.

**How do you build $A_y$?** Take the matrix of coefficients and replace the column of $y$ with the constant terms. The other columns stay as they are.

**Does $|A| = 0$ mean that there are infinitely many solutions?** Not by itself. There may be none. Compare the ranks of $A$ and $A^*$ to decide.

**Why do you write the system again for each special value?** With the number in place, relations between the rows are easy to see, and you avoid operations that are valid only for other values.

**What do you do if the parameter appears only among the constants?** The determinant doesn't depend on it. If it is zero, look for the values of the parameter that make both ranks equal, and only for those is there a solution.

## What to take away

To discuss a system, find the values of the parameter that make $|A|$ zero. For all the others there is one solution, and Cramer's rule gives it as quotients of determinants. For each special value, write the system with its number and compare the ranks. Don't divide by an expression that may be zero, and don't call a system indeterminate before you have checked the augmented matrix.
