---
topic: "maths-translations-and-vectors"
---

### 1. Move it

The quadrilateral $A(-2, 0)$, $B(1, -1)$, $C(2, 2)$, $D(-1, 3)$ is moved so that $A$ lands on $(3, 4)$. Where do the others land? How far did each point travel?

<details>
<summary>Solution</summary>

$\vec{v} = (5, 4)$: $B'(6, 3)$, $C'(7, 6)$, $D'(4, 7)$. Each traveled $\sqrt{41} \approx 6.4$ units.

</details>

### 2. A chain

A robot moves by $(3, -2)$, $(-5, 4)$, $(1, 6)$ and then by an unknown vector, and it ends up where it started. What's the last one? How far did it drive in all?

<details>
<summary>Solution</summary>

Sum of the three: $(-1, 8)$. So the last one is $(1, -8)$. Distance: $\sqrt{13} + \sqrt{41} + \sqrt{37} + \sqrt{65} \approx 3.61 + 6.40 + 6.08 + 8.06 = 24.2$.

</details>

### 3. Three parallelograms

Three corners of a parallelogram are $(1, 1)$, $(5, 2)$ and $(3, 6)$. Find all the possible fourth corners.

<details>
<summary>Solution</summary>

Take each of the three as the one opposite the missing corner: add the other two and subtract it. $(5 + 3 - 1, \; 2 + 6 - 1) = (7, 7)$; $(1 + 3 - 5, \; 1 + 6 - 2) = (-1, 5)$; $(1 + 5 - 3, \; 1 + 2 - 6) = (3, -3)$.

</details>

### 4. Points of a segment

$A(2, -1)$ and $B(14, 8)$. Find the midpoint and the two points that divide $AB$ into three equal parts, with vectors.

<details>
<summary>Solution</summary>

$\overrightarrow{AB} = (12, 9)$. Midpoint: $A + \frac{1}{2}(12, 9) = (8, 3.5)$. Thirds: $A + (4, 3) = (6, 2)$ and $A + (8, 6) = (10, 5)$.

</details>

### 5. The bridge

Two villages $A(0, 5)$ and $B(12, -6)$ lie on different sides of a river that runs between $y = 0$ and $y = -2$. A bridge has to cross the river at a right angle. Where do you build it, so that the way from $A$ to $B$ is as short as possible? (Slide $B$ by the bridge.)

<details>
<summary>Solution</summary>

The bridge is always the vector $(0, -2)$. So slide $B$ up by 2: $B^*(12, -4)$. Now the shortest way from $A$ to $B^*$ is a straight line: slope $\frac{-9}{12} = -\frac{3}{4}$, $y = 5 - \frac{3}{4}x$. It reaches $y = 0$ at $x = \frac{20}{3} \approx 6.67$. There's the bridge. Length: $\sqrt{144 + 81} + 2 = 17$.

</details>
