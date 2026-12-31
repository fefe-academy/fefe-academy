---
topic: "maths-5-e-002-the-confidence-interval-and-what-it-really-means"
---

### 1. Build the interval

A sample of 100 batteries lasts 40 h on average. The deviation is known, 5 h. Give the 95% confidence interval. How large must the sample be to have an error of less than half an hour?

<details>
<summary>Solution</summary>

$E = 1.96 \times \frac{5}{10} = 0.98$: $(39.0,\ 41.0)$ h. For $E < 0.5$: $n > \left(\frac{1.96 \times 5}{0.5}\right)^2 = 384.2$: 385 batteries.

</details>

### 2. A proportion

In a survey of 400 people, 52% say that they'll vote yes. Can you say with 95% confidence that yes will win?

<details>
<summary>Solution</summary>

$E = 1.96\sqrt{\frac{0.52 \times 0.48}{400}} = 0.049$. The interval goes from 47.1% to 56.9%, and includes values under 50%. You can't say it. With 2,400 people $E$ would be 0.02, and only just would the lower end reach 50%.

</details>
