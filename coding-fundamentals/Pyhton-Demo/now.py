import math
from scipy.stats import norm

# Given data
data = [
    2.5, 3.2, 2.1, 2.8, 3.5, 2.4, 2.9, 2.6, 3.1, 2.7,
    2.3, 3.4, 2.9, 2.5, 3.0, 2.8, 2.2, 3.3, 2.6, 2.9,
    2.4, 3.1, 2.7, 2.5, 3.2, 2.9, 2.8, 3.0, 2.6, 2.4,
    3.3, 2.7, 2.9, 2.5, 3.1, 2.8, 2.6, 2.9, 2.7, 2.0
]

# Step 1: Calculate sample statistics
n = len(data)
mean = sum(data) / n
variance = sum((x - mean) ** 2 for x in data) / (n - 1)
std_dev = math.sqrt(variance)

# Step 2: Define hypothesized population mean
mu0 = 3.0  # Claimed mean

# Step 3: Calculate Z-statistic
z = (mean - mu0) / (std_dev / math.sqrt(n))

# Step 4: Calculate p-value (left-tailed test)
p_value = norm.cdf(z)

# Step 5: Print results
print(f"Sample Mean: {mean:.4f}")
print(f"Sample Standard Deviation: {std_dev:.4f}")
print(f"Z-statistic: {z:.4f}")
print(f"P-value: {p_value:.6f}")

# Step 6: Decision
alpha = 0.05
if p_value < alpha:
    print("Reject the null hypothesis.")
    print("Conclusion: The university's claim is valid (mean response time is less than 3 seconds).")
else:
    print("Fail to reject the null hypothesis.")
    print("Conclusion: Not enough evidence to support the university's claim.")