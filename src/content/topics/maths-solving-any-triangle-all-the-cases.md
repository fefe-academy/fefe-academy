---
title: "Solving Any Triangle: All the Cases"
level: 4
subject: maths
unit: "C"
order: 6
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Three pieces of a triangle are given, and the other three are wanted. One table tells you which rule to use, and where a second solution hides."
---
At a hardware store, somebody asks for "a triangle of wood with the angles 50, 60 and 70 degrees". The man at the counter looks up. "How big?" Good question. With three angles, you've got a shape, but no size. It could be for a dollhouse or for a roof. So three pieces of information are enough, but there has to be at least one **side** among them.

## Which rule?

| You know | Name | First step |
| --- | --- | --- |
| three sides | SSS | cosine rule, largest angle |
| two sides and the angle between them | SAS | cosine rule, third side |
| one side and two angles | ASA, AAS | third angle, then the sine rule |
| two sides and an angle opposite one of them | SSA | sine rule, **maybe two** |
| three angles | AAA | no size, infinitely many |

There's a simple way to remember it. If you have a **complete pair**, a side with its opposite angle, take the sine rule. If you don't, take the cosine rule.

![A flowchart: is there a side with its opposite angle? Yes leads to the sine rule, no leads to the cosine rule.](/figures/trichoice.svg)

## Case by case

**Example 1. SSS.** 5, 7, 10. $\cos\gamma = \frac{25 + 49 - 100}{70} = -0.3714$: $\gamma = 111.8°$. $\sin\alpha = \frac{5\sin 111.8°}{10}$: $\alpha = 27.7°$. $\beta = 40.5°$.

**Example 2. SAS.** $b = 14$, $c = 9$, $\alpha = 48°$. $a = \sqrt{196 + 81 - 252\cos 48°} = 10.41$. Now a smaller angle first: $\gamma$ opposite the 9: $\sin\gamma = \frac{9\sin 48°}{10.41}$, $\gamma = 40.0°$. $\beta = 92.0°$.

Why the smaller one first? Because the smaller one must be acute. If you'd asked for $\beta$ with the sine rule, then the calculator would say 88.0°, and that's wrong. It never tells you about obtuse angles. Here's the trap that most people fall into.

**Example 3. ASA.** $c = 20$, $\alpha = 36°$, $\beta = 81°$: $\gamma = 63°$, $a = 13.19$, $b = 22.17$.

**Example 4. SSA.** $a = 9$, $c = 11$, $\alpha = 42°$. $\sin\gamma = \frac{11\sin 42°}{9} = 0.8178$: 54.9° or 125.1°. Both fit, as $125.1° + 42° < 180°$. First: $\beta = 83.1°$, $b = 13.35$. Second: $\beta = 12.9°$, $b = 3.00$.

**Example 5.** SSA with the cosine rule: $81 = b^2 + 121 - 22b\cos 42°$: $b^2 - 16.35b + 40 = 0$: $b = 13.35$ or 3.00. The quadratic equation finds both of them by itself. Many people like it better for this reason.

## Other pieces

**Example 6.** The area's given: $a = 10$, $b = 12$, $A = 45$. $\sin\gamma = \frac{90}{120} = 0.75$: 48.6° or 131.4°. Two triangles again. $c = 9.19$ or 20.07.

**Example 7.** The perimeter and the angles: $P = 60$, $\alpha = 50°$, $\beta = 60°$, $\gamma = 70°$. The sides are as the sines: $0.766 : 0.866 : 0.940$, all together 2.572. So multiply by $\frac{60}{2.572} = 23.33$: 17.9, 20.2, 21.9.

**Example 8.** $b = 8$, $c = 5$, and the median to $a$ is 4.5. $4m^2 = 2b^2 + 2c^2 - a^2$: $81 = 128 + 50 - a^2$: $a = 9.85$. From here on, it's SSS.

## Check like a pro

1. Do the angles add up to 180°? (Only useful if you've calculated all three separately.)
2. Is the longest side opposite the largest angle?
3. Is each side shorter than the other two together?
4. Calculate $\frac{a}{\sin\alpha}$, $\frac{b}{\sin\beta}$, $\frac{c}{\sin\gamma}$: all the same?

**Example 9.** In Example 2: $\frac{10.41}{\sin 48°} = 14.01$, $\frac{14}{\sin 92.0°} = 14.01$, $\frac{9}{\sin 40.0°} = 14.00$. Good. With the wrong 88.0°, the angles would've added up to 176°.

Keep three or four decimals while you're calculating, and round only at the end. If you round an angle to whole degrees, then the next side can be off by 2%.

**Example 10.** Isosceles triangles and right ones don't need any of this. For 10, 10, 12, drop the altitude: $\cos\beta = \frac{6}{10}$, 53.1°. Look first, and calculate afterward.

**Example 11.** The altitude $h_c = 6$, $a = 10$ and $b = 7$. $\sin\beta = \frac{6}{10}$ and $\sin\alpha = \frac 67$. The pieces of $c$ are $\sqrt{100 - 36} = 8$ and $\sqrt{49 - 36} = 3.61$. Now, either the altitude falls inside, and $c = 11.61$, or outside, and $c = 4.39$. Once more, there are two, and this time, you can see why in the sketch.

## Your turn

**You know $a$, $b$ and $\gamma$. How do you begin?** With the cosine rule for $c$.

**You know $\alpha$, $\beta$ and $c$. And now?** $\gamma = 180° - \alpha - \beta$, then the sine rule.

**Why isn't AAA enough?** It fixes the shape, but not the size. All the similar triangles fit.

**When do you have to look for two triangles?** With two sides and an angle opposite one of them, or two sides and the area.

**Why do you find the smaller angle first after SAS?** Because it must be acute, so the sine gives the right one.

## What to take away

If there's a side with its opposite angle, take the sine rule. Otherwise, take the cosine rule. Find the largest angle with the cosine, and be suspicious whenever you get an angle from its sine.
