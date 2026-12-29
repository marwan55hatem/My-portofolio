---
title: "AI Office Assistant"
summary: "A Windows app, online service and website for small companies: employees track focus with AI that runs on their own PC, and managers get reports, tasks, meetings and chat."
category: "Computer Vision / LLM / Full stack"
date: "graduation project, 2026"
highlights:
  - "YOLO12n person and phone detection, active-window and idle tracking, all on the employee's PC"
  - "Multi-company FastAPI and PostgreSQL service with row-level security"
  - "AI chat that combines an own intent classifier, document search and an LLM on Groq"
  - "500+ automated tests across the app, service and website"
tags: ["Python", "PyTorch", "YOLO12n", "PyQt5", "FastAPI", "PostgreSQL", "Next.js", "Groq"]
github: "https://github.com/marwan55hatem/AI-Office-Assistant-App"
order: 1
task: "Focus tracking on the employee's PC, with reports and chat for managers"
result: "Camera images never leave the PC; 500+ automated tests"
---
![Office Assistant website, with the line Focus, measured. Privately. above a team focus chart with example data](../../assets/projects/ai-office-assistant-cover.png)

## The problem

Productivity tools often send screenshots or camera images to a server. Small companies still need reports, tasks and communication in one place. This project gives managers the reports while the **camera picture, screenshots and window titles stay on the employee's PC**.

## Approach

- **Detection on the PC:** **YOLO12n** finds the person and any phone on the webcam. Combined with the active window and keyboard and mouse idle time, it drives three timers: focus, distraction and away. Sessions keep running offline and sync later.
- **AI tools on the PC:** **BART-large-CNN** summarises text and PDFs, and **MarianMT** translates between English, Arabic, French and German.
- **AI chat:** a small intent classifier trained for the app answers questions about tasks and calendar from the user's own data. General and document questions go to an LLM on **Groq** through the company's server, with **BM25** search over company documents.
- **Online service:** **FastAPI** and **PostgreSQL**, with each company's data separated in the code and again by row-level security. It covers reports, tasks, meeting requests and live chat over WebSocket.
- **Website:** a **Next.js** portal in English and Arabic, with dark and light themes.

## Stack

Python, PyTorch, PyQt5, YOLO12n, Hugging Face, FastAPI, PostgreSQL, Next.js, Groq.
