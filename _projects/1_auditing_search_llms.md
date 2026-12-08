---
layout: page
title: Auditing search engines & LLMs for political bias
description: A scalable, privacy-preserving bot framework to audit algorithmic bias around elections
img: assets/img/project-auditing-icon.png
importance: 1
category: research
related_publications: true
---

How do search engines and large language models (LLMs) shape the information people find about upcoming elections? Do their results give political parties and ideological leanings equal visibility, even when the searches are neutral? What does it mean for an algorithm to be biased in its attention? And should every party get equal visibility when their vote shares differ so much?

These are some of the questions behind this project. Using a bot-based auditing system I developed, we collected and analysed the outputs of four search engines (Google, Bing, Yahoo and DuckDuckGo) and two LLM-based chatbots (ChatGPT and Copilot) in the run-up to two major elections: the 2024 European Parliament elections and the 2024 US presidential election.

Before the EU elections, the results showed a strong skew towards the radical right. Before the US election, they showed a tilt towards the Republican agenda, which was especially pronounced on Google.

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/election-spotlight-light.svg" title="Search results spotlighting certain parties" class="img-fluid rounded z-depth-1 only-light" %}
        {% include figure.liquid loading="eager" path="assets/img/election-spotlight-dark.png" title="Search results spotlighting certain parties" class="img-fluid rounded z-depth-1 only-dark" %}
    </div>
</div>

The full findings are in the preprint below.

{% cite damiao2026algorithmic %}
{% cite damiao2026crossnational %}
