---
title: "AI Analyst Platform"
summary: "Managers upload sales data and ask business questions in English or Arabic. Every number in the answer comes from code that was actually run, with the evidence shown."
category: "LLM agents / Machine learning"
date: "2026, in development"
highlights:
  - "Tool-calling agent over SQL, sandboxed Python and stored ML results"
  - "Forecasting, anomaly detection, customer segments, churn and what-if modules"
  - "1,000+ automated tests"
tags: ["FastAPI", "Celery", "PostgreSQL", "DuckDB", "LightGBM", "MLflow", "Next.js", "Groq"]
github: "https://github.com/marwan55hatem/ai-analyst-platform"
order: 2
task: "Business questions answered from uploaded sales data, in English or Arabic"
result: "Figures come from executed code with evidence; 1,000+ automated tests"
---
![Dashboard with headline figures, revenue trend and a list of what needs attention, shown with synthetic data](../../assets/projects/ai-analyst-platform.png)

## The problem

A language model can write a convincing business answer with invented numbers. The goal was an analyst that managers can check: **the model never calculates a figure itself**.

## Approach

- **Agent:** a tool-calling LLM agent picks from SQL, Python in a memory-limited sandbox, and stored model results. A checker compares the numbers in the answer with the tool results, and the evidence is shown beside it.
- **Machine learning:** sales forecasting with backtests against a simple baseline, anomaly detection, customer segmentation, churn risk with SHAP reasons, and what-if scenarios. Results carry a confidence level and sample size.
- **Data handling:** CSV and Excel upload, data-quality scoring, a cleaning plan that never overwrites the original, and dataset versions.
- **Privacy:** each company's data is kept apart, and customer IDs are replaced with codes before the model sees them.
- **Reports:** PDF reports and alerts in English and Arabic.

## Status

The analysis, chat, dashboard and reports are built. The full evaluation suite, final security hardening and deployment are still in progress.

## Stack

FastAPI, Celery, Redis, PostgreSQL, DuckDB, scikit-learn, LightGBM, SHAP, MLflow, Next.js, Groq, Docker.
