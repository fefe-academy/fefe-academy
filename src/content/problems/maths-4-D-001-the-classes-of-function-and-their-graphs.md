---
topic: "maths-4-d-001-the-classes-of-function-and-their-graphs"
---

### 1. Domain and range

Find the domain and the range of $f(x) = \sqrt{9 - x^2}$. What shape is its graph?

<details>
<summary>Solution</summary>

$9 - x^2 \ge 0$: domain $[-3, 3]$. The largest value is at 0: range $[0, 3]$. If $y = \sqrt{9 - x^2}$, then $x^2 + y^2 = 9$ with $y \ge 0$: the top half of a circle.

</details>

### 2. Compose and undo

With $f(x) = 2x + 1$ and $g(x) = x^2$, find $f \circ g$, $g \circ f$ and $f^{-1}$.

<details>
<summary>Solution</summary>

$f(g(x)) = 2x^2 + 1$. $g(f(x)) = (2x + 1)^2$. They're different: the order matters. $y = 2x + 1$ gives $x = \frac{y - 1}{2}$, so $f^{-1}(x) = \frac{x - 1}{2}$.

</details>

### 3. The tide

The depth of a harbor is 8 m at noon, high tide, and 2 m at 6 p.m., low tide. Write a cosine for it. When can a boat that needs 6.5 m leave in the afternoon?

<details>
<summary>Solution</summary>

The middle is 5 m and the amplitude 3. The period is 12 h: $h(t) = 5 + 3\cos\left(\frac{\pi t}{6}\right)$. $h = 6.5$ when the cosine is $\frac{1}{2}$: $\frac{\pi t}{6} = \frac{\pi}{3}$, $t = 2$. The boat must leave before 2 p.m., or wait until 10.

</details>
