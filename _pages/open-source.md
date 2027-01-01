---
layout: page
permalink: /zh/open-source/
title: 开源
description: SOARLAB 的开源项目、论文代码和研究工具。
nav: true
nav_order: 4
lang: zh
translation_url: /open-source/
---

<div class="soar-open-hero">
  <img src="{{ '/assets/img/soarlab-256.png' | relative_url }}" alt="SOARLAB logo">
  <div>
    <p class="soar-eyebrow">Open systems for flying general intelligence</p>
    <h1>开源项目</h1>
    <p>SOARLAB 坚持把可复现系统、真实机器人平台和研究工具开源出来。这里汇总实验室新项目以及与代表论文对应的代码、项目主页和硬件平台。</p>
    <p><a class="btn btn-primary" href="https://github.com/NJU-SOARLAB" rel="external nofollow noopener" target="_blank">访问 SOARLAB GitHub</a></p>
  </div>
</div>

## 实验室项目

<div class="soar-open-grid">
  <article class="soar-open-card soar-open-card--featured">
    <p class="soar-open-card__tag">SOARLAB · 2026 年底开源 · 感知 / 仿真 / 机械设计构建</p>
    <img class="soar-open-card__image soar-open-card__image--contain" src="{{ '/assets/img/space-stack/space-stack-architecture-zh.png' | relative_url }}" alt="AI Agent 驱动的空间机器人全栈闭环架构图">
    <h3>SOARLAB Space Open-Source Stack (Late 2026)</h3>
    <p>SOARLAB 面向空间机器人与自主飞行集群的全栈开源计划：覆盖去中心化集群 SLAM 与行星/月面着陆 VIO（<strong>D<sup>2</sup>SLAM 2.0</strong>）、空间机器人轨道物理仿真与 VR 遥操作平台（<strong>SOARSpaceLab</strong>）以及面向 Agent 的大型机器人参数化机械设计工作台（<strong>SOAR Workbench</strong>），三大仓库已开放公开占位页，预计 2026 年底正式开源。</p>
    <div class="soar-open-card__links">
      <a href="{{ '/zh/space-stack/' | relative_url }}">专题介绍页</a>
      <a href="https://github.com/NJU-SOARLAB/D2SLAM2.0" rel="external nofollow noopener" target="_blank">D²SLAM 2.0</a>
      <a href="https://github.com/NJU-SOARLAB/SOARSpaceLab" rel="external nofollow noopener" target="_blank">SOARSpaceLab</a>
      <a href="https://www.soar-lab.org/soar-workbench/zh/">SOAR Workbench</a>
    </div>
  </article>

  <article class="soar-open-card" data-card-href="https://www.soar-lab.org/soar-workbench/zh/">
    <p class="soar-open-card__tag">SOARLAB · 机械设计 · 官网已上线，源码 2026 年底开源</p>
    <img class="soar-open-card__image" src="{{ '/assets/img/soar-workbench/showcase.jpg' | relative_url }}" alt="SOAR Workbench 作品：Apollo 11 登月舱、biped25 双足机器人与 SR-100 动量轮支架">
    <h3><a class="soar-open-card__title-link" href="https://www.soar-lab.org/soar-workbench/zh/">SOAR Workbench</a></h3>
    <p class="soar-live-stars" data-github-repo="NJU-SOARLAB/soar-workbench" data-star-label="stars" data-star-fallback="★ stars unavailable">Loading stars...</p>
    <p>面向 Coding Agent 的大型机器人与航天器机械设计工作台：落盘的设计树、每次构建都跑的 11 项确定性检查、有限元，以及面向加工和仿真的导出。官网上可以直接转着看 Apollo 11 登月舱、桌面双足和动量轮支架的三维模型，旁边附有当时交给 Agent 的提示词。</p>
    <div class="soar-open-card__links">
      <a href="https://www.soar-lab.org/soar-workbench/zh/">项目主页</a>
      <a href="https://www.soar-lab.org/soar-workbench/zh/#showcase">三维作品展示</a>
      <a href="https://www.soar-lab.org/soar-workbench/docs/">文档站</a>
      <a href="https://github.com/NJU-SOARLAB/soar-workbench" rel="external nofollow noopener" target="_blank">GitHub</a>
    </div>
  </article>

  <article class="soar-open-card" data-card-href="{{ '/SoarFPV/' | relative_url }}">
    <p class="soar-open-card__tag">SOARLAB · 无人机飞行模拟器 · GPLv3</p>
    <img class="soar-open-card__image" src="{{ '/SoarFPV/art/cover.webp' | relative_url }}" alt="SoarFPV 概念图，一架穿越机在山谷中飞行" loading="lazy">
    <h3><a class="soar-open-card__title-link" href="{{ '/SoarFPV/' | relative_url }}">SoarFPV</a></h3>
    <p>在浏览器里飞穿越机、固定翼和直升机。用 3 寸小机穿过机库赛门，或驾驶涡喷飞越海峡。9 款机型、8 张地图，支持手柄标定、飞行练习、联机竞速和空战。需要支持 WebGPU 的浏览器。</p>
    <div class="soar-open-card__links">
      <a href="{{ '/SoarFPV/' | relative_url }}">开始飞行</a>
      <a href="https://github.com/NJU-SOARLAB/SoarFPV/blob/main/README.md" rel="external nofollow noopener" target="_blank">操作指南</a>
      <a href="https://github.com/NJU-SOARLAB/SoarFPV" rel="external nofollow noopener" target="_blank">GitHub</a>
    </div>
  </article>

  <article class="soar-open-card" data-card-href="{{ '/swiftbox/' | relative_url }}">
    <p class="soar-open-card__tag">SOARLAB · 浏览器演示 · 计算机视觉</p>
    <img class="soar-open-card__image" src="{{ '/swiftbox/detected.jpg' | relative_url }}" alt="SwiftBox 在骑行照片中框出人和自行车" loading="lazy">
    <h3><a class="soar-open-card__title-link" href="{{ '/swiftbox/' | relative_url }}">HeurSwiftBox</a></h3>
    <p>在手机上检测和分割 20 类常见物体。S10 的检测程序只有 9,782 字节 C 源码，Duo 把检测与分割合在 8,913 字节 C 源码中，均含全部参数。默认打开精度更高的标准版。可手动画框、修正前景并导出透明 PNG。图片留在本机，无需神经网络。</p>
    <div class="soar-open-card__links">
      <a href="{{ '/swiftbox/' | relative_url }}">目标检测</a>
      <a href="{{ '/swiftbox/' | relative_url }}?model=s10">S10 紧凑版</a>
      <a href="{{ '/swiftbox/' | relative_url }}?task=segment">实例分割</a>
      <a href="{{ '/swiftbox/' | relative_url }}?model=duo&amp;task=segment">Duo 检测与分割</a>
      <a href="{{ '/swiftbox/benchmarks/' | relative_url }}">多数据集与神经网络对比</a>
      <a href="https://github.com/NJU-SOARLAB/HeurSwiftBox">GitHub 源码</a>
    </div>
  </article>

  <article class="soar-open-card" data-card-href="https://www.soar-lab.org/oh-my-beni/zh/">
    <p class="soar-open-card__tag">SOARLAB · 轮足机器人 · LGPL-3.0 开源</p>
    <img class="soar-open-card__image soar-open-card__image--contain" src="{{ '/assets/img/oh-my-beni/architecture-zh.png' | relative_url }}" alt="OhMyBeni 全栈系统架构图">
    <h3><a class="soar-open-card__title-link" href="https://www.soar-lab.org/oh-my-beni/zh/">OhMyBeni</a></h3>
    <p class="soar-live-stars" data-github-repo="NJU-SOARLAB/oh-my-beni" data-star-label="stars" data-star-fallback="★ stars unavailable">Loading stars...</p>
    <p>为 Mondo Beni 轮足机器人打造的开源跨平台 Rust 开发套件（macOS / Linux）：用单个后台服务统一管好加密通信、主摄 H.265 视频与姿态 HUD、全双工语音回声消除、15 维 ESKF 轮足里程计、3D 驾驶舱、DeepSeek Harness / ClawSpine 具身智能体，以及免安装 C++ ROS 2 的原生 DDS 桥接。</p>
    <div class="soar-open-card__links">
      <a href="https://www.soar-lab.org/oh-my-beni/zh/">项目主页</a>
      <a href="https://www.soar-lab.org/oh-my-beni/docs/">文档站</a>
      <a href="https://github.com/NJU-SOARLAB/oh-my-beni" rel="external nofollow noopener" target="_blank">GitHub</a>
      <a href="https://www.soar-lab.org/oh-my-beni/docs/guide/ros2.html">ROS 2</a>
    </div>
  </article>

  <article class="soar-open-card">
    <p class="soar-open-card__tag">SOARLAB · 人形机器人 · 开源</p>
    <img class="soar-open-card__image" src="{{ '/assets/img/publication_preview/echo-g.jpg' | relative_url }}" alt="ECHO-G overview: speech and text conditioning, dataset, benchmark, and real-robot execution">
    <h3>ECHO-G</h3>
    <p class="soar-live-stars" data-github-repo="NJU-SOARLAB/ECHO-G" data-star-label="stars" data-star-fallback="★ stars unavailable">Loading stars...</p>
    <p>让人形机器人说话时手舞足蹈、踩准节拍：从语音和带时间戳的文本直接生成 Unitree G1 全身动作，端到端全身控制，可在 Jetson Orin AGX 上运行。代码、数据集与模型权重均已开源。</p>
    <div class="soar-open-card__links">
      <a href="https://github.com/NJU-SOARLAB/ECHO-G" rel="external nofollow noopener" target="_blank">GitHub</a>
      <a href="https://echo-g-project.github.io/" rel="external nofollow noopener" target="_blank">Project</a>
      <a href="https://arxiv.org/abs/2609.39575" rel="external nofollow noopener" target="_blank">Paper</a>
      <a href="https://www.bilibili.com/video/BV1dJHi6DELp/" rel="external nofollow noopener" target="_blank">Video</a>
      <a href="https://huggingface.co/gaopusen/ECHO-G" rel="external nofollow noopener" target="_blank">Models</a>
    </div>
  </article>

  <article class="soar-open-card">
    <p class="soar-open-card__tag">SOARLAB · Agent Tooling</p>
    <img class="soar-open-card__image" src="{{ '/assets/img/publication_preview/openprism.jpg' | relative_url }}" alt="OpenPrism architecture preview">
    <h3>OpenPrism</h3>
    <p class="soar-live-stars" data-github-repo="NJU-SOARLAB/OpenPrism" data-star-label="stars" data-star-fallback="★ stars unavailable">Loading stars...</p>
    <p>面向 OpenCode 生态的多层级绘图插件，把 Mermaid 结构图、Matplotlib 论文级可视化、Plotly.js 交互图表和 AIGC 图像生成带到 AI coding agent 工作流中。</p>
    <div class="soar-open-card__links">
      <a href="https://github.com/NJU-SOARLAB/OpenPrism" rel="external nofollow noopener" target="_blank">GitHub</a>
    </div>
  </article>
</div>

## 论文关联项目

<div class="soar-open-grid">
  <article class="soar-open-card">
    <p class="soar-open-card__tag">IROS 2026</p>
    <img class="soar-open-card__image" src="{{ '/assets/img/publication_preview/aug.jpg' | relative_url }}" alt="AUG figure 1 preview">
    <h3>AUG</h3>
    <p>A perception-aware UAV graph-based planner for GNSS-denied navigation in feature-sparse environments. It routes through structure-rich corridors and keeps the onboard estimator better conditioned.</p>
    <div class="soar-open-card__links">
      <a href="https://fegkkd.github.io/IROS2026AUG/" rel="external nofollow noopener" target="_blank">Project</a>
      <a href="{{ '/publications/#feng2026aug' | relative_url }}">Paper</a>
    </div>
  </article>

  <article class="soar-open-card">
    <p class="soar-open-card__tag">TRO 2025</p>
    <img class="soar-open-card__image" src="{{ '/assets/img/publication_preview/fint.jpg' | relative_url }}" alt="FINT tunnel flight preview">
    <h3>FINT</h3>
    <p class="soar-live-stars" data-github-repo="HKUST-Aerial-Robotics/FINT" data-star-label="stars" data-star-fallback="★ stars unavailable">Loading stars...</p>
    <p>对应论文 <em>Autonomous Flights Inside Narrow Tunnels</em>，面向狭窄隧道自主飞行的系统与代码。</p>
    <div class="soar-open-card__links">
      <a href="https://github.com/HKUST-Aerial-Robotics/FINT" rel="external nofollow noopener" target="_blank">Code</a>
      <a href="https://doi.org/10.1109/TRO.2025.3548525" rel="external nofollow noopener" target="_blank">Paper</a>
    </div>
  </article>

  <article class="soar-open-card">
    <p class="soar-open-card__tag">IROS 2024</p>
    <img class="soar-open-card__image" src="{{ '/assets/img/publication_preview/omninxt.jpg' | relative_url }}" alt="OmniNxt system preview">
    <h3>OmniNxt</h3>
    <p class="soar-live-stars" data-github-repo="HKUST-Aerial-Robotics/OmniNxt" data-star-label="stars" data-star-fallback="★ stars unavailable">Loading stars...</p>
    <p>开源、紧凑、具备全向视觉感知能力的无人机平台，支持全向定位、稠密建图与真实飞行验证。</p>
    <div class="soar-open-card__links">
      <a href="https://github.com/HKUST-Aerial-Robotics/OmniNxt" rel="external nofollow noopener" target="_blank">Code</a>
      <a href="https://hkust-aerial-robotics.github.io/OmniNxt" rel="external nofollow noopener" target="_blank">Project</a>
      <a href="https://doi.org/10.1109/IROS58592.2024.10802134" rel="external nofollow noopener" target="_blank">Paper</a>
    </div>
  </article>

  <article class="soar-open-card">
    <p class="soar-open-card__tag">TRO 2024</p>
    <img class="soar-open-card__image" src="{{ '/assets/img/publication_preview/d2slam.jpg' | relative_url }}" alt="D2SLAM system preview">
    <h3>D<sup>2</sup>SLAM</h3>
    <p class="soar-live-stars" data-github-repo="HKUST-Aerial-Robotics/D2SLAM" data-star-label="stars" data-star-fallback="★ stars unavailable">Loading stars...</p>
    <p>面向无人机集群的去中心化、分布式协同视觉惯性 SLAM 系统，强调近场相对状态估计和全局一致性。</p>
    <div class="soar-open-card__links">
      <a href="https://github.com/HKUST-Aerial-Robotics/D2SLAM" rel="external nofollow noopener" target="_blank">Code</a>
      <a href="https://doi.org/10.1109/TRO.2024.3422003" rel="external nofollow noopener" target="_blank">Paper</a>
    </div>
  </article>

  <article class="soar-open-card">
    <p class="soar-open-card__tag">TRO 2023 · Best Paper</p>
    <img class="soar-open-card__image" src="{{ '/assets/img/publication_preview/racer.jpg' | relative_url }}" alt="RACER exploration preview">
    <h3>RACER</h3>
    <p class="soar-live-stars" data-github-repo="SYSU-STAR/RACER" data-star-label="stars" data-star-fallback="★ stars unavailable">Loading stars...</p>
    <p>去中心化多无人机快速协同探索系统，获 IEEE TRO King-Sun Fu Memorial Best Paper Award。</p>
    <div class="soar-open-card__links">
      <a href="https://github.com/SYSU-STAR/RACER" rel="external nofollow noopener" target="_blank">Code</a>
      <a href="https://doi.org/10.1109/TRO.2023.3236945" rel="external nofollow noopener" target="_blank">Paper</a>
    </div>
  </article>

  <article class="soar-open-card">
    <p class="soar-open-card__tag">TRO 2022</p>
    <img class="soar-open-card__image" src="{{ '/assets/img/publication_preview/omni-swarm.jpg' | relative_url }}" alt="Omni-Swarm system preview">
    <h3>Omni-Swarm</h3>
    <p class="soar-live-stars" data-github-repo="HKUST-Aerial-Robotics/Omni-swarm" data-star-label="stars" data-star-fallback="★ stars unavailable">Loading stars...</p>
    <p>面向无人机集群的全向视觉惯性 UWB 状态估计系统，支撑厘米级相对状态估计和集群一致性。</p>
    <div class="soar-open-card__links">
      <a href="https://github.com/HKUST-Aerial-Robotics/Omni-swarm" rel="external nofollow noopener" target="_blank">Code</a>
      <a href="https://doi.org/10.1109/TRO.2022.3182503" rel="external nofollow noopener" target="_blank">Paper</a>
    </div>
  </article>

  <article class="soar-open-card">
    <p class="soar-open-card__tag">SLAM Software</p>
    <img class="soar-open-card__image" src="{{ '/assets/img/publication_preview/vins-fisheye.jpg' | relative_url }}" alt="VINS-Fisheye point cloud preview">
    <h3>VINS-Fisheye</h3>
    <p class="soar-live-stars" data-github-repo="xuhao1/VINS-Fisheye" data-star-label="stars" data-star-fallback="★ stars unavailable">Loading stars...</p>
    <p>VINS-Fusion 的鱼眼版本，支持 GPU/VisionWorks 加速，是 Omni-Swarm 系统的一部分，也可独立用于机器人定位。</p>
    <div class="soar-open-card__links">
      <a href="https://github.com/xuhao1/VINS-Fisheye" rel="external nofollow noopener" target="_blank">Code</a>
    </div>
  </article>
</div>
