---
layout: single
permalink: /misc/
title: Misc
author_profile: true
feature_row:
  - image_path: teasers/lineupiq.svg
    alt: "Mixed-integer program selecting a salary-cap-optimal eight-player lineup"
    title: "LineupIQ"
    excerpt: "Salary-cap-optimal daily NBA lineups for DraftKings, solved as a binary integer program that maximizes projected fantasy points under the $50,000 cap. Runs automatically every day on GitHub Actions and tracks projected versus actual performance. For entertainment only. [Source on GitHub](https://github.com/leelening/lineupiq)."
    url: https://leelening.github.io/lineupiq/
    btn_label: "View project"
    btn_class: "btn--primary"
  - image_path: teasers/mulval.svg
    alt: "MulVAL attack graph nodes mapped to PDDL init state, actions, and goal"
    title: "MulVAL to PDDL"
    excerpt: "Converts MulVAL logical attack graphs into PDDL for automated planners: leaf facts become the initial state, interaction rules become STRIPS actions, and derived privileges become predicates and the goal. Runs entirely in the browser from MulVAL's `VERTICES.CSV` and `ARCS.CSV`, and produces `domain.pddl` and `problem.pddl`. Used in our [ACC 2023 paper](https://arxiv.org/abs/2210.07385) on proactive sensor placement in probabilistic attack graphs. [Source on GitHub](https://github.com/leelening/mulval_to_pddl)."
    url: https://leelening.github.io/mulval_to_pddl/
    btn_label: "View project"
    btn_class: "btn--primary"
  - image_path: teasers/pddl-parser.svg
    alt: "PDDL domain and problem expanded into a graph of reachable states and grounded actions"
    title: "PDDL Parser"
    excerpt: "A small, dependency-free Python tool that reads a STRIPS-style PDDL domain and problem (with typing and negative preconditions), grounds every lifted action over the declared objects, and explores the reachable state space by breadth-first search from the initial state. The result is a labelled, deterministic transition system ready for classical planning, MDP solving, or attack-graph analysis. Ships as a Python library, a CLI, and an in-browser demo. [Source on GitHub](https://github.com/leelening/pddl_parser)."
    url: https://leelening.github.io/pddl_parser/
    btn_label: "View project"
    btn_class: "btn--primary"
excerpt: "A searchable list of classic computer science and robotics books, side projects by Lening Li (LineupIQ, MulVAL to PDDL, PDDL Parser), and a map of places travelled."
---

## Books

{% include books-search.html %}

## Side projects

Built outside of research and work.

{% include feature_row type="left" %}

## Travel

Places I have been — for conferences, collaborations, and the occasional detour.

<iframe title="Map of places Lening Li has travelled" src="https://www.google.com/maps/d/embed?mid=1mPxrGmrqmegurNBm9nqcHp1WHrs5xNI5&ll=30,0&z=2" width="100%" height="560" style="border:0;" loading="lazy"></iframe>
