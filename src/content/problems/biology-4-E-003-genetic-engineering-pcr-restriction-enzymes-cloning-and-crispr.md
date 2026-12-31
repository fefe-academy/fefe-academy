---
topic: "biology-4-e-003-genetic-engineering-pcr-restriction-enzymes-cloning-and-crispr"
---

### 1. How many copies?

You start with 10 molecules of DNA and do 30 cycles of PCR. How many do you have if everything goes perfectly? And if each cycle multiplies by 1.9?

<details>
<summary>Solution</summary>

$10 \times 2^{30} = 1.1 \times 10^{10}$. With 1.9: $2.3 \times 10^9$.

</details>

### 2. Cut the circle

A plasmid of 6,000 pairs has two sites for EcoRI, and is cut into pieces of 2,000 and 4,000. BamHI cuts it once. With both you get 2,000, 1,500 and 2,500. Where does BamHI cut?

<details>
<summary>Solution</summary>

The 4,000 piece has disappeared and $1{,}500 + 2{,}500 = 4{,}000$. So it cuts inside it, 1,500 from one of its ends.

</details>

### 3. How often does it cut?

EcoRI recognizes six bases, GAATTC. How many times would it cut a human genome of $3.2 \times 10^9$ pairs? How long must a CRISPR guide be to find a single place?

<details>
<summary>Solution</summary>

Once every $4^6 = 4{,}096$: 780,000 cuts. It needs $4^n > 3.2 \times 10^9$: $n \geq 16$. CRISPR uses 20.

</details>
