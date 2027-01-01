---
title: "Le Chatelier's Principle: The Problems"
level: 5
subject: chemistry
unit: "F"
order: 6
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Squeeze it, heat it, add something, take something away. Predict what an equilibrium will do, prove it with Q and choose the conditions of a factory."
---
The most important reaction for your dinner isn't in the kitchen. It is the one that turns the nitrogen of the air into ammonia, and it feeds half of humankind. It runs at 450 °C and 200 atmospheres. Someone chose those numbers. If you look closely, they seem absurd: heat is bad for the yield. Behind each lies an argument, and you can have the same argument with pencil and paper.

## What does the principle say?

If you disturb a system at equilibrium, it shifts in the direction that **partly undoes** the disturbance.

| Change | It shifts | Does $K$ change? |
| --- | --- | --- |
| add a reactant | toward products | no |
| take away a product | toward products | no |
| raise the pressure (smaller volume) | toward **fewer** moles of gas | no |
| raise the temperature | in the **endothermic** direction | **yes** |
| add a solid or a catalyst | nowhere | no |
| add an inert gas at constant volume | nowhere | no |
| add an inert gas at constant pressure | toward **more** moles of gas | no |

**Partly** is the key word. If you add hydrogen, part is used up, but there will still be more than before.

## Prove it with Q

The principle predicts. $Q$ **proves**, and in a good answer you give both.

$$
Q < K: \rightarrow \qquad Q > K: \leftarrow
$$

**Problem 1. Halving the volume.** $\mathrm{N_2 + 3\,H_2 \rightleftharpoons 2\,NH_3}$. All concentrations double. $Q = \frac{(2[\text{NH}_3])^2}{2[\text{N}_2](2[\text{H}_2])^3} = \frac{4}{16}K = \frac{K}{4}$. $Q < K$: to the right, toward fewer moles of gas.

In general, if the volume is divided by $r$, $Q = K\,r^{\Delta n}$. With $\Delta n = 0$, nothing moves.

**Problem 2. The inert gas.** You pump argon into a closed vessel. The total pressure rises, but the **concentrations** of the others don't change. $Q = K$: nothing. If the vessel can swell at constant pressure, everything is diluted, and it is like increasing the volume.

## How much does K change with temperature?

**Van 't Hoff's equation:**

$$
\ln\frac{K_2}{K_1} = -\frac{\Delta H}{R}\left(\frac{1}{T_2} - \frac{1}{T_1}\right)
$$

**Problem 3.** For ammonia, $K_p = 6 \times 10^5$ at 298 K and $\Delta H = -92$ kJ. Find it at 723 K. $\ln\frac{K_2}{K_1} = \frac{92{,}000}{8.31}\left(\frac{1}{723} - \frac{1}{298}\right) = 11{,}071 \times (-1.973 \times 10^{-3}) = -21.8$. $K_2 = 6 \times 10^5 \times 3.3 \times 10^{-10} = 2 \times 10^{-4}$. (Measured: about $5 \times 10^{-5}$, since $\Delta H$ changes a little.) A fall of nine powers of ten.

## Think like an engineer

![Percentage of ammonia at equilibrium against pressure, with one curve for each temperature. It rises with pressure and falls with temperature. A point marks the usual conditions of a plant.](/figures/ammonia-yield.svg)

**Problem 4. Ammonia.** Exothermic, four moles of gas give two.

- **Yield** asks for cold and high pressure.
- **Rate** asks for heat. At 25 °C it would give almost 100%, in centuries.
- **Cost** asks for no enormous pressures, because steel is expensive and dangerous.

Agreement: **450 °C, 200 atm, an iron catalyst**. About 15 to 20% per pass. Then the ammonia is cooled and **taken out as a liquid**, which pulls the equilibrium again, and the gas that is left goes around once more. In the end, 97%.

The catalyst doesn't give more ammonia. It lets you work at 450 instead of 800 °C, and that is what gives more.

**Problem 5. Sulfur trioxide.** $\mathrm{2\,SO_2 + O_2 \rightleftharpoons 2\,SO_3}$, $\Delta H = -198$ kJ. Cold and pressure. But at 1 atm and 450 °C it already gives 97%, so pressure isn't worth its price. An excess of air is used, which is free, to push the $\mathrm{SO_2}$ to the end.

**Problem 6. The color of the glass.** $\mathrm{2\,NO_2}$ (brown) $\mathrm{\rightleftharpoons N_2O_4}$ (colorless), $\Delta H = -57$ kJ. In ice: to the right, pale. If you squeeze a syringe full of it, first it gets **darker**, because everything is more concentrated, and a second later **paler**, but not as pale as at the start. In that second you have watched the principle working.

**Problem 7. In your blood.** $\mathrm{Hb + O_2 \rightleftharpoons HbO_2}$. In the lungs there is a lot of oxygen: to the right. In a muscle, little: to the left. On a mountain, your body makes more **Hb** to pull the equilibrium.

## Your turn

**What does Le Chatelier's principle say?** A system at equilibrium that is disturbed shifts in the direction that partly undoes the change.

**What is the only change that alters the value of K?** A change of temperature. The others move the equilibrium without changing the constant.

**What does a catalyst do to an equilibrium?** It makes it arrive sooner, but doesn't shift it, because it speeds up both directions equally.

**Why is ammonia made at 450 °C if heat lowers the yield?** At low temperature the reaction would be far too slow, so a middle point between speed and yield is chosen.

**What happens if you add an inert gas at constant volume?** Nothing shifts, because the concentrations of the gases that take part don't change.

## What to take away

Name the change, say which way it shifts to counter it and prove it with $Q$. Pressure favors the side with fewer moles of gas and heat favors the endothermic direction. Only temperature changes $K$, following van 't Hoff. Catalysts and solids don't shift anything. In industry you look for an agreement between yield, speed and cost, and taking out the product is often the best trick.
