---
title: "Zatoona (الزتونة)"
summary: "A study assistant for university students: upload lectures and past exams, then ask questions, get summaries and generate practice exams, with the exact slide shown as the source."
category: "RAG / LLM"
date: "2026"
highlights:
  - "Every answer sentence cites its lecture, slide and bullet"
  - "Hybrid keyword and vector search with a reranker, across Arabic and English"
  - "Right page ranked first for 24 of 24 test questions on a 631-page course"
tags: ["RAG", "FastAPI", "Chroma", "BM25", "LangChain", "Groq", "React"]
order: 3
task: "Cited answers, summaries and practice exams from a student's own lectures"
result: "Right page ranked first for 24 of 24 test questions on a 631-page course"
---
![Zatoona olive logo above a lecture slide with the source line highlighted](../../assets/projects/zatoona-cover.png)

## The problem

AI chatbots answer confidently even when they are wrong, and a student cannot tell. Zatoona uses **only the student's own lectures**, shows where each sentence came from, and says so when the lectures do not hold the answer.

## Approach

- **Checked sources:** the model returns block IDs, never page locations. Code confirms that each ID was really shown to the model, then turns it into "Lecture 3, Slide 4, Bullet 7". Sentences without a valid source are dropped.
- **Hybrid search:** **BM25** keywords and multilingual vectors are merged, then reordered by a **cross-encoder reranker**. An Arabic question can find an English slide.
- **Difficult files:** a vision model reads scanned pages, diagrams and equations, and students can correct any block.
- **Practice exams:** multiple choice, true/false and short answer at three levels, with an answer key and PDF export. A second AI call reviews every question.

## Results

Tested on a real NLP course of 12 lectures and 631 pages.

- Search put the right page first for **24 of 24** questions, and 21 of 24 without the reranker.
- **11 of 12** answers cited an expected page.
- **3 of 3** questions from outside the course were refused.
- About **7 in 10** generated exam questions were usable as they were, judged by hand on one exam.

This is a small test, and its questions were written by someone who had read the slides, so students' own questions will be harder.

## Stack

FastAPI, SQLite, Chroma, BM25, LangChain, Groq, PyMuPDF, React, Tailwind CSS.
