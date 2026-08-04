# 📄 StatSpread.io Printable Reference Cheat Sheet
## Master Z-Score & P-Value Spreadsheet Formula Reference

---

### 1. Mathematical Z-Score Formula
$$Z = \frac{X - \mu}{\sigma}$$
* **$X$**: Raw Score / Individual Observation
* **$\mu$**: Population Mean
* **$\sigma$**: Population Standard Deviation (Must be $> 0$)

---

### 2. Spreadsheet Formula Syntax

| Task / Formula Goal | Microsoft Excel Formula Syntax | Google Sheets Formula Syntax |
| :--- | :--- | :--- |
| **Calculate Z-Score** | `=STANDARDIZE(x, mean, standard_dev)` | `=STANDARDIZE(value, mean, standard_dev)` |
| **Left-Tail Probability $P(Z \le z)$** | `=NORM.S.DIST(z, TRUE)` | `=NORMSDIST(z)` |
| **Right-Tail Probability $P(Z \ge z)$** | `=1 - NORM.S.DIST(z, TRUE)` | `=1 - NORMSDIST(z)` |
| **Find Z-Score from Cumulative %** | `=NORM.S.INV(probability)` | `=NORMSINV(probability)` |

---

### 3. Z-Score Interpretation Quick Guide
* **$Z = 0.00$**: Score is exactly equal to the mean.
* **$Z = +1.00$**: Score is $1.00$ standard deviation ABOVE the mean ($84.13\%$ cumulative).
* **$Z = +1.96$**: Score is at the 97.5th percentile ($2.5\%$ upper tail critical $Z$).
* **$Z = -1.00$**: Score is $1.00$ standard deviation BELOW the mean ($15.87\%$ cumulative).
* **$Z = -1.96$**: Score is at the 2.5th percentile ($2.5\%$ lower tail critical $Z$).

---
*© 2026 StatSpread.io — Free Downloadable Reference Cheat Sheet*
