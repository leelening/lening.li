---
layout: single
permalink: /research/kinex/
title: "Kinex: One Agent for Any Robot"
description: "A robotics harness that connects coding agents to real hardware and simulators through skills, tools, and devices, including ROS 2 integration."
excerpt: "A robotics harness that connects coding agents to real hardware and simulators through skills, tools, and devices, including ROS 2 integration."
---

**Kinex connects coding agents to robots.** Describe the hardware and the task in plain language; the agent can write and run code, observe the environment, and coordinate robot devices to carry out the task. It works with **real hardware**, **simulation**, and **ROS 2**.

[Project website](https://kinex-agent.org/){: .btn .btn--primary}
[GitHub](https://github.com/stacx-lab/kinex){: .btn}
[Documentation](https://kinex-agent.org/docs/){: .btn}
[Technical report](https://arxiv.org/abs/2612.12448){: .btn}

{% include figure image_path="/images/teasers/kinex.svg" alt="Kinex logo" class="figure--logo" %}

## From instructions to robot actions

Built on the Pi coding agent, Kinex organizes robot interaction into three layers:

- **Skills** provide task procedures and guidance that the agent can load when needed.
- **Tools** carry out perception, computation, and control, including code the agent writes for a task.
- **Devices** expose typed interfaces to robot hardware, simulators, and model services.

Arms, grippers, cameras, and mobile bases remain individually accessible. The agent combines them for each task and uses observations and execution feedback to decide what to do next. Existing ROS 2 packages can be reused through adapters, while [Kinex-Sim](https://github.com/stacx-lab/kinex-sim) exposes simulated robots through the same device interfaces.

## Demos and release

The [project gallery](https://kinex-agent.org/#gallery) shows real robots solving a pocket cube, transferring a test tube, collecting litter, hanging a red cup, and picking blue objects from text instructions.

**Kinex v1.0.0 was released on October 15, 2026.** [Kinex v1.2.0](https://github.com/stacx-lab/kinex/releases/tag/v1.2.0) (December 7, 2026) added self-improvement: agents practice tasks in simulation, and a separate agent distills what worked into a shared library of tools and skills. The project is open source under the [Apache 2.0 license](https://github.com/stacx-lab/kinex/blob/main/LICENSE).
