---
layout: page
permalink: /space-stack/
title: SOARLAB Space Open-Source Stack (Late 2026)
description: SOARLAB's open-source robotics stack spanning perception (D²SLAM 2.0), orbital physics simulation (SOARSpaceLab), and agent-oriented mechanical design (SOAR Workbench), planned for release in late 2026.
nav: false
lang: en
translation_url: /zh/space-stack/
---

<div class="soar-open-hero soar-stack-hero">
  <img src="{{ '/assets/img/soarlab-256.png' | relative_url }}" alt="SOARLAB logo">
  <div>
    <p class="soar-stack-badge">Open Source · Late 2026</p>
    <h1>SOARLAB Space Open-Source Stack</h1>
    <p>An open, full-stack robotics engineering suite from <strong>SOARLAB (Flying General Intelligence Lab), School of Intelligence Science and Technology, Nanjing University</strong>. Spanning <strong>onboard collaborative perception</strong>, <strong>orbital physics simulation &amp; VR teleoperation</strong>, and <strong>agent-oriented parametric mechanical design</strong>, all three repositories are scheduled for public open-source release in late 2026.</p>
    <div class="soar-stack-actions">
      <a class="soar-stack-btn-primary" href="https://github.com/NJU-SOARLAB" rel="external nofollow noopener" target="_blank">SOARLAB GitHub</a>
      <a href="#pillar-perception">01 Perception · D²SLAM 2.0</a>
      <a href="#pillar-simulation">02 Simulation · SOARSpaceLab</a>
      <a href="#pillar-design">03 Design · SOAR Workbench</a>
    </div>
  </div>
</div>

## End-to-End Engineering Loop

<figure class="soar-stack-arch">
  <img src="{{ '/assets/img/space-stack/space-stack-architecture-en.png' | relative_url }}" alt="AI-Agent-Driven Space-Robot Stack Architecture: Design, Simulation, Autonomy, Benchmark, and Open Source">
  <figcaption>AI-Agent-Driven Space-Robot Stack Architecture (Design · Simulation · Autonomy · Benchmark · Open Source) · <a href="{{ '/zh/space-stack/' | relative_url }}">Chinese version</a></figcaption>
</figure>

Each system works standalone and connects cleanly into a unified **Design → Simulation → Onboard Perception** workflow:

<div class="soar-stack-flow">
  <div class="soar-stack-step">
    <p class="soar-stack-step__num">01 · Mechanical Design</p>
    <h3>SOAR Workbench</h3>
    <p>Persistent Design Tree, AIGC concept iteration, parametric CAD, and deterministic OCCT checks—exporting both manufacturing packs and paired full-joint / rigid-body LoD simulation models.</p>
  </div>
  <div class="soar-stack-step">
    <p class="soar-stack-step__num">02 · Simulation &amp; Teleop</p>
    <h3>SOARSpaceLab</h3>
    <p>Native C++20 orbital ephemeris &amp; PhysX contact dynamics, isolated RobotIO algorithm processes, and RTX / PICO VR teleoperation for in-orbit servicing evaluation and data recording.</p>
  </div>
  <div class="soar-stack-step">
    <p class="soar-stack-step__num">03 · Autonomous Perception</p>
    <h3>D²SLAM 2.0</h3>
    <p>ROS 2 Jazzy visual-inertial-GNSS swarm SLAM with dedicated planetary/lunar powered-descent VIO optimizations (central gravity, star-tracker fusion, online extrinsic priors).</p>
  </div>
</div>

## Three Open-Source Pillars

<div class="soar-stack-pillars">

  <article id="pillar-perception" class="soar-stack-pillar">
    <div class="soar-stack-pillar__head">
      <p class="soar-open-card__tag">Pillar 01 · Perception</p>
      <span class="soar-stack-badge">Open Source · Late 2026</span>
    </div>
    <h3>D<sup>2</sup>SLAM 2.0</h3>
    <p class="soar-live-stars" data-github-repo="NJU-SOARLAB/D2SLAM2.0" data-star-label="stars" data-star-fallback="★ NJU-SOARLAB/D2SLAM2.0">Stars loading...</p>
    <p>The next-generation ROS 2 successor to D<sup>2</sup>SLAM (<em>IEEE Transactions on Robotics, 2024</em>), combining decentralized aerial-swarm visual-inertial-GNSS SLAM with dedicated planetary-navigation optimizations for map-free lunar powered-descent VIO.</p>
    <img class="soar-stack-pillar__img" src="{{ '/assets/img/space-stack/d2slam2-overview.png' | relative_url }}" alt="D2SLAM 2.0 system architecture overview">
    <ul class="soar-stack-list">
      <li><strong>Planetary &amp; Lunar Powered-Descent VIO:</strong> Replaces flat-Earth gravity with central-body spherical gravity and planetary rotation, tightly fusing star-tracker attitude (<code>StarTrackerFactor</code>) with a 3-DoF alignment state, velocity-mode marginalization, nadir gating, online camera-IMU extrinsic estimation with calibration priors (<code>ExtrinsicPriorFactor</code>), and optional Doppler radar velocity factors. Across 8 SOARSpaceLab Tranquility Base descent trajectories (10 km → touchdown, ~113 km track, industrial MEMS IMU + star tracker, map-free / no loop closure), touchdown drift reaches <strong>56 ± 16 m</strong> and <strong>0.02 m/s</strong> vs. 309 ± 39 m / 0.87 m/s for star-tracker + pure INS under the same sensor error model.</li>
      <li><strong>High-Altitude Downward EIS &amp; Adaptive Keyframes:</strong> Supports downward monocular fisheye cameras with GPU-accelerated electronic image stabilization (EIS), landmark-based ground-height estimation, altitude-adaptive keyframe selection, and height-aware loop filtering.</li>
      <li><strong>Native ROS 2 Jazzy &amp; Tightly-Coupled GNSS-VIO:</strong> Full migration off ROS 1 / LCM with single-packet, packet-loss-tolerant wireless multicast <code>/swarm</code> topics, plus sliding-window raw GNSS pseudorange/Doppler fusion and PPS synchronization for terrestrial missions.</li>
      <li><strong>Native TensorRT Front-End &amp; Multi-Platform Docker:</strong> SuperPoint / XFeat, NetVLAD, and optional LighterGlue on native TensorRT with single-upload GPU processing and sparse on-GPU decoding (5 MB → 155 KB/frame), cutting EuRoC runtime (37 → 25 ms/frame) across x86_64 GPU, Jetson Orin/Thor, and CPU-only VIO images.</li>
    </ul>
    <div class="soar-open-card__links">
      <a href="https://github.com/NJU-SOARLAB/D2SLAM2.0" rel="external nofollow noopener" target="_blank">GitHub · NJU-SOARLAB/D2SLAM2.0</a>
      <a href="https://ieeexplore.ieee.org/document/10582478" rel="external nofollow noopener" target="_blank">IEEE T-RO 2024 Paper</a>
    </div>
  </article>

  <article id="pillar-simulation" class="soar-stack-pillar">
    <div class="soar-stack-pillar__head">
      <p class="soar-open-card__tag">Pillar 02 · Simulation</p>
      <span class="soar-stack-badge">Open Source · Late 2026</span>
    </div>
    <h3>SOARSpaceLab</h3>
    <p class="soar-live-stars" data-github-repo="NJU-SOARLAB/SOARSpaceLab" data-star-label="stars" data-star-fallback="★ NJU-SOARLAB/SOARSpaceLab">Stars loading...</p>
    <p>A space-robot simulation and teleoperation platform built on NVIDIA Isaac Sim / PhysX. A native C++20 simulation core unifies solar-system ephemerides, free-flying dual-arm manipulation, operable spacecraft, isolated algorithm processes, and VR teleoperation.</p>
    <img class="soar-stack-pillar__img soar-stack-pillar__img--cover" src="{{ '/assets/img/space-stack/soarspacelab-overview.jpg' | relative_url }}" alt="SOARSpaceLab Dashboard with SR-500 dual-arm space robot">
    <ul class="soar-stack-list">
      <li><strong>Unified Orbital &amp; Contact Physics:</strong> 34 natural bodies driven by SPICE ephemerides, decoupling double-precision global orbital coordinates from local PhysX contact solving with automatic full-physics / rigid-body LoD switching.</li>
      <li><strong>Native C++20 Simulation Core:</strong> World clock, gravity and contact, propulsion and reaction wheels, propellant/mass bookkeeping, and electro-thermal networks execute in C++ at 30 / 50 / 100 Hz.</li>
      <li><strong>Free-Flying Dual-Arm Robots &amp; Operable Spacecraft:</strong> Supports the SR-500 dual-arm robot family (automatic arm stow/deploy, physical tool exchange, work lights, thermal management) and modular operable spacecraft including the ISS.</li>
      <li><strong>RobotIO Algorithm Processes &amp; VR Teleoperation:</strong> Connects perception, planning, control, PX4 SITL, and onboard agents over unified observations and command leases, paired with RTX rendering, NVENC HEVC streaming, a web Dashboard, and PICO VR teleoperation.</li>
    </ul>
    <div class="soar-open-card__links">
      <a href="https://github.com/NJU-SOARLAB/SOARSpaceLab" rel="external nofollow noopener" target="_blank">GitHub · NJU-SOARLAB/SOARSpaceLab</a>
    </div>
  </article>

  <article id="pillar-design" class="soar-stack-pillar">
    <div class="soar-stack-pillar__head">
      <p class="soar-open-card__tag">Pillar 03 · Mechanical Design</p>
      <span class="soar-stack-badge">Open Source · Late 2026</span>
    </div>
    <h3><a href="https://www.soar-lab.org/soar-workbench/">SOAR Workbench</a></h3>
    <p class="soar-live-stars" data-github-repo="NJU-SOARLAB/soar-workbench" data-star-label="stars" data-star-fallback="★ NJU-SOARLAB/soar-workbench">Stars loading...</p>
    <p>An agent-oriented parametric CAD and mechanical design workbench for complex multi-hundred-part robots. Built around a persistent Design Tree, it couples AIGC concept exploration, single-track parametric CAD, a deterministic engineering Harness, and human-in-the-loop 3D review.</p>
    <img class="soar-stack-pillar__img" src="{{ '/assets/img/space-stack/soarworkbench-overview.jpg' | relative_url }}" alt="SOAR Workbench Apollo 11 LM-5 AIGC-to-CAD review sheet">
    <ul class="soar-stack-list">
      <li><strong>Persistent Design Tree &amp; L1–L4 Stage Gating:</strong> Organizes whole robot → subsystems → sub-assemblies → parts with multi-level relative coordinate skeletons, mass/envelope budgets, BREP/STEP caches, and progressive maturity gates.</li>
      <li><strong>Three Nested Design Loops:</strong> Integrates an AIGC visual concept loop (with locked COTS masks and matched-viewpoint review boards), a sub-assembly Agent Harness loop, and whole-robot integration rounds.</li>
      <li><strong>Deterministic OCCT Verification (<code>swb go</code>):</strong> Single-command feedback combining GLB build, mass/CoM summary, and 11 deterministic checks (among them watertight solids, mass budget, exact OCCT Boolean interference, contact connectivity, keep-out zones, envelopes and interfaces, requirements, and COTS protection), plus static FEM, motion sweeps, and simplified thermal networks.</li>
      <li><strong>Manufacturing &amp; Simulation Export:</strong> Exports per-part <code>.step</code>, hidden-line orthographic drawings (SVG / DXF / PDF), print-ready <code>.stl</code>, hierarchical BOMs, Cycles studio review sheets, and paired full-joint + rigid-body LoD simulation packages.</li>
    </ul>
    <div class="soar-open-card__links">
      <a href="https://www.soar-lab.org/soar-workbench/">Website</a>
      <a href="https://www.soar-lab.org/soar-workbench/#showcase">3D Showcase</a>
      <a href="https://www.soar-lab.org/soar-workbench/docs/en/">Docs</a>
      <a href="https://github.com/NJU-SOARLAB/soar-workbench" rel="external nofollow noopener" target="_blank">GitHub · NJU-SOARLAB/soar-workbench</a>
    </div>
  </article>

</div>

<section class="soar-stack-share">
  <div>
    <h2>Follow &amp; Share the Release</h2>
    <p>All three public repositories are now live on GitHub as release placeholders while source cleanup, public asset packaging, and documentation are finalized for <strong>late 2026</strong>. Star or watch the repositories for updates, or scan the QR code to share this page.</p>
    <div class="soar-open-card__links">
      <a href="{{ '/open-source/' | relative_url }}">Back to SOARLAB Open Source</a>
      <a href="{{ '/zh/space-stack/' | relative_url }}">中文版</a>
    </div>
  </div>
  <div class="soar-stack-share__qr">
    <img src="{{ '/assets/img/space-stack/space-stack-qr-en.png' | relative_url }}" alt="QR code for SOARLAB Space Open-Source Stack">
    <span>www.soar-lab.org/space-stack/</span>
  </div>
</section>
