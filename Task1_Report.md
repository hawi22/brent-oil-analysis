# Brent Oil Price Analysis Workflow

## 1. Analysis Steps
- **Data Preprocessing:** Convert dates, handle missing values, and calculate log returns.
- **Exploratory Data Analysis (EDA):** Identify trends and volatility using rolling statistics.
- **Change Point Detection:** Implement a Bayesian model using PyMC to detect structural breaks.
- **Event Correlation:** Overlay detected change points with major geopolitical/OPEC events.
- **Quantification:** Measure the percentage change in price mean before and after events.

## 2. Assumptions and Limitations
- **Assumptions:** We assume markets react efficiently to news and that structural breaks in data correlate with external shocks.
- **Limitations:** Statistical correlation does not prove causation. External factors like the USD strength or seasonal demand may influence prices simultaneously with political events.

## 3. Communication Channels
- **Stakeholders:** Investors, Policymakers, Energy Companies.
- **Formats:** Interactive React Dashboard, Weekly PDF Summary Reports.