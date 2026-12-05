---
layout: page
permalink: /zh/space-stack/
title: SOARLAB Space Open-Source Stack (Late 2026)
description: 南京大学 SOARLAB 面向空间与飞行机器人的开源技术栈：感知（D²SLAM 2.0）、仿真（SOARSpaceLab）与机械设计构建（SOAR Workbench），预计 2026 年底正式开源。
nav: false
lang: zh
translation_url: /space-stack/
---

<div class="soar-open-hero soar-stack-hero">
  <img src="{{ '/assets/img/soarlab-256.png' | relative_url }}" alt="SOARLAB logo">
  <div>
    <p class="soar-stack-badge">Open Source · Late 2026 · 预计 2026 年底开源</p>
    <h1>SOARLAB Space Open-Source Stack</h1>
    <p>南京大学智能科学与技术学院 <strong>SOARLAB（飞行通用智能课题组）</strong> 面向空间机器人与自主飞行集群打造的全栈开源体系，覆盖<strong>机载协同感知</strong>、<strong>轨道物理仿真与遥操作</strong>以及<strong>面向 Agent 的参数化机械设计构建</strong>三大核心底座，预计于 2026 年底分模块正式开源。</p>
    <div class="soar-stack-actions">
      <a class="soar-stack-btn-primary" href="https://github.com/NJU-SOARLAB" rel="external nofollow noopener" target="_blank">SOARLAB GitHub</a>
      <a href="#pillar-perception">01 感知 · D²SLAM 2.0</a>
      <a href="#pillar-simulation">02 仿真 · SOARSpaceLab</a>
      <a href="#pillar-design">03 机械设计 · SOAR Workbench</a>
    </div>
  </div>
</div>

## 全链路协同闭环

<figure class="soar-stack-arch">
  <img src="{{ '/assets/img/space-stack/space-stack-architecture-zh.png' | relative_url }}" alt="AI Agent 驱动的空间机器人全栈闭环架构图：平台 · 仿真 · 算法 · 评测 · 开源">
  <figcaption>AI Agent 驱动的空间机器人全栈闭环架构（平台 · 仿真 · 算法 · 评测 · 开源）· <a href="{{ '/space-stack/' | relative_url }}">查看英文版架构图</a></figcaption>
</figure>

三套系统既可独立使用，也可首尾相接形成「**结构设计 → 高保真物理仿真 → 机载自主感知**」的工程研发闭环：

<div class="soar-stack-flow">
  <div class="soar-stack-step">
    <p class="soar-stack-step__num">01 · 机械设计构建</p>
    <h3>SOAR Workbench</h3>
    <p>以自有设计树、AIGC 视觉定型与 OCCT 确定性校验驱动多百零件级复杂机器人建模，直接导出加工包与完整物理 / 刚体 LoD 仿真资产。</p>
  </div>
  <div class="soar-stack-step">
    <p class="soar-stack-step__num">02 · 仿真与遥操作</p>
    <h3>SOARSpaceLab</h3>
    <p>原生 C++20 轨道动力学与 PhysX 接触仿真、独立算法接口 RobotIO 与 RTX / PICO VR 遥操作，支撑在轨服务验证与科研数据采集。</p>
  </div>
  <div class="soar-stack-step">
    <p class="soar-stack-step__num">03 · 自主协同感知</p>
    <h3>D²SLAM 2.0</h3>
    <p>ROS 2 Jazzy 与原生 TensorRT 前端加持的视觉-惯性-GNSS 协同 SLAM，并专项优化行星/月面动力下降单目 VIO（中心引力、星敏融合、在线安装角估计）。</p>
  </div>
</div>

## 三大开源模块

<div class="soar-stack-pillars">

  <article id="pillar-perception" class="soar-stack-pillar">
    <div class="soar-stack-pillar__head">
      <p class="soar-open-card__tag">Pillar 01 · 感知 / Perception</p>
      <span class="soar-stack-badge">Open Source · Late 2026</span>
    </div>
    <h3>D<sup>2</sup>SLAM 2.0</h3>
    <p class="soar-live-stars" data-github-repo="NJU-SOARLAB/D2SLAM2.0" data-star-label="stars" data-star-fallback="★ NJU-SOARLAB/D2SLAM2.0">Loading stars...</p>
    <p>承接发表于 <em>IEEE Transactions on Robotics (2024)</em> 的 D<sup>2</sup>SLAM 架构，全面重构面向 ROS 2 的去中心化分布式视觉-惯性-GNSS 协同 SLAM 系统，并针对<strong>行星/月面动力下降着陆</strong>等深空高空场景进行了专项导航优化。</p>
    <img class="soar-stack-pillar__img" src="{{ '/assets/img/space-stack/d2slam2-overview.png' | relative_url }}" alt="D2SLAM 2.0 system architecture overview">
    <ul class="soar-stack-list">
      <li><strong>行星与月面动力下降 VIO 专项优化</strong>：升级为天体中心引力与自转科氏项建模，紧耦合星敏感器姿态（<code>StarTrackerFactor</code>）与三自由度星敏-IMU 对准状态，结合速度模态边缘化、天底角门限、在线相机安装角标定先验（<code>ExtrinsicPriorFactor</code>）及可选多普勒雷达测速因子；在 SOARSpaceLab 月面静海 8 条下降轨迹（10 km 至触地、约 113 km 航程、工业 MEMS IMU + 星敏、无地图无回环）仿真中，触地位置漂移 <strong>56 ± 16 m</strong>、速度误差 <strong>0.02 m/s</strong>（同误差模型下星敏 + 纯惯导为 309 ± 39 m / 0.87 m/s）。</li>
      <li><strong>高空下视稳像与自适应关键帧</strong>：支持下视单目鱼眼相机 GPU 电子稳像（EIS）虚拟视角、基于路标的对地高度估计、高度自适应关键帧选择与高度感知回环过滤。</li>
      <li><strong>原生 ROS 2 Jazzy 与 GNSS 紧耦合</strong>：移除全部 ROS 1 / LCM 依赖，提供单包容丢包的无线广播 <code>/swarm</code> 组播通信；地球场景支持滑动窗口原始 GNSS 伪距/多普勒紧耦合与 PPS 时间同步。</li>
      <li><strong>原生 TensorRT GPU 前端与多平台支持</strong>：SuperPoint / XFeat、NetVLAD 及 LighterGlue 原生 TensorRT 推理，单次上传 GPU 稀疏解码（5 MB → 155 KB/帧），EuRoC 估计耗时 37 → 25 ms/帧，提供 x86_64 GPU、Jetson Orin/Thor 与纯 CPU VIO 容器环境。</li>
    </ul>
    <div class="soar-open-card__links">
      <a href="https://github.com/NJU-SOARLAB/D2SLAM2.0" rel="external nofollow noopener" target="_blank">GitHub · NJU-SOARLAB/D2SLAM2.0</a>
      <a href="https://ieeexplore.ieee.org/document/10582478" rel="external nofollow noopener" target="_blank">IEEE T-RO 2024 论文</a>
    </div>
  </article>

  <article id="pillar-simulation" class="soar-stack-pillar">
    <div class="soar-stack-pillar__head">
      <p class="soar-open-card__tag">Pillar 02 · 仿真 / Simulation</p>
      <span class="soar-stack-badge">Open Source · Late 2026</span>
    </div>
    <h3>SOARSpaceLab</h3>
    <p class="soar-live-stars" data-github-repo="NJU-SOARLAB/SOARSpaceLab" data-star-label="stars" data-star-fallback="★ NJU-SOARLAB/SOARSpaceLab">Loading stars...</p>
    <p>面向自由漂浮双臂空间机器人与可操作航天器的高保真仿真与遥操作平台。以运行在 NVIDIA Isaac Sim / PhysX 之上的原生 C++20 物理核心为底座，统一承载太阳系星历轨道动力学、机械臂接触操作、独立算法进程与 VR 遥操作。</p>
    <img class="soar-stack-pillar__img soar-stack-pillar__img--cover" src="{{ '/assets/img/space-stack/soarspacelab-overview.jpg' | relative_url }}" alt="SOARSpaceLab Dashboard with SR-500 dual-arm space robot">
    <ul class="soar-stack-list">
      <li><strong>统一太阳系星历与接触物理</strong>：34 颗自然天体遵循 SPICE 星历，全局双精度轨道坐标与局部 PhysX 接触求解解耦，并支持近场完整物理与远场刚体动力学的自动 LoD 切换。</li>
      <li><strong>原生 C++ 实时仿真核心</strong>：世界时钟、引力摄动、推进器与动量轮分配、推进剂质量更新与电热网络全部在 C++ 端运行（30 / 50 / 100 Hz 可配置）。</li>
      <li><strong>自由漂浮双臂机器人与可操作航天器</strong>：内置 SR-500 系列双臂空间机器人（机械臂自动收展、物理工具换装、灯光与热管理）及国际空间站等模块化可操作航天器场景。</li>
      <li><strong>RobotIO 独立算法接口与双端遥操作</strong>：感知、规划、控制、PX4 软件在环飞控与星载智能体作为独立 Python/C++ 进程接入，配合 RTX 渲染、NVENC HEVC 图传、浏览器控制台与 PICO 头显遥操作。</li>
    </ul>
    <div class="soar-open-card__links">
      <a href="https://github.com/NJU-SOARLAB/SOARSpaceLab" rel="external nofollow noopener" target="_blank">GitHub · NJU-SOARLAB/SOARSpaceLab</a>
    </div>
  </article>

  <article id="pillar-design" class="soar-stack-pillar">
    <div class="soar-stack-pillar__head">
      <p class="soar-open-card__tag">Pillar 03 · 机械设计构建 / Mechanical Design</p>
      <span class="soar-stack-badge">Open Source · Late 2026</span>
    </div>
    <h3><a href="https://www.soar-lab.org/soar-workbench/zh/">SOAR Workbench</a></h3>
    <p class="soar-live-stars" data-github-repo="NJU-SOARLAB/soar-workbench" data-star-label="stars" data-star-fallback="★ NJU-SOARLAB/soar-workbench">Loading stars...</p>
    <p>面向 Coding Agent 与工程师协作的大型机器人参数化机械设计工作台。以自有落盘设计树为核心，将 AIGC 概念探索、单轨参数化 CAD 建模、确定性工程 Harness 与三维交互把关串联成可装配、可加工、可仿真的完整流程。</p>
    <img class="soar-stack-pillar__img" src="{{ '/assets/img/space-stack/soarworkbench-overview.jpg' | relative_url }}" alt="SOAR Workbench Apollo 11 LM-5 AIGC-to-CAD review sheet">
    <ul class="soar-stack-list">
      <li><strong>自有设计树与 L1–L4 分层门禁</strong>：按「整机 → 子系统 → 子装配 → 零件」隔离上下文，统一管理多级相对坐标骨架、质量包络预算、BREP/STEP 缓存与由概念到制造放行的四档成熟度门禁。</li>
      <li><strong>三层嵌套设计循环</strong>：融合 AIGC 视觉定型循环（含外购件保护蒙版与同视角对照）、子装配 Agent Harness 闭环（改码 → 构建 → 测量 → 检查）以及整机分层集成校验。</li>
      <li><strong>11 项确定性检查与工程校核</strong>：单命令 <code>swb go</code> 完成水密性、质量预算、OCCT 精确布尔干涉、装配连通、禁区、包络与接口、需求验收、外购锁定件等校验，并支持静态 FEM、运动扫掠与简化热网络分析。</li>
      <li><strong>制造与仿真双导出</strong>：一键输出单件 <code>.step</code>、消隐三视图（SVG / DXF / PDF）、切片 <code>.stl</code>、树状 BOM、GPU Cycles 影棚审阅板，以及完整关节版 + 刚体 LoD 版仿真包。</li>
    </ul>
    <div class="soar-open-card__links">
      <a href="https://www.soar-lab.org/soar-workbench/zh/">项目主页</a>
      <a href="https://www.soar-lab.org/soar-workbench/zh/#showcase">三维作品展示</a>
      <a href="https://www.soar-lab.org/soar-workbench/docs/">文档站</a>
      <a href="https://github.com/NJU-SOARLAB/soar-workbench" rel="external nofollow noopener" target="_blank">GitHub · NJU-SOARLAB/soar-workbench</a>
    </div>
  </article>

</div>

<section class="soar-stack-share">
  <div>
    <h2>关注开源发布与分享</h2>
    <p>三个项目的公开仓库均已上线，代码整理、文档与公开资产打包正在稳步推进中，预计于 <strong>2026 年底</strong> 陆续正式发布。欢迎前往 GitHub 点亮 <strong>Star / Watch</strong> 获取发布通知，或扫描右侧二维码分享本页。</p>
    <div class="soar-open-card__links">
      <a href="{{ '/zh/open-source/' | relative_url }}">返回 SOARLAB 开源总览</a>
      <a href="{{ '/space-stack/' | relative_url }}">English Version</a>
    </div>
  </div>
  <div class="soar-stack-share__qr">
    <img src="{{ '/assets/img/space-stack/space-stack-qr-zh.png' | relative_url }}" alt="QR code for SOARLAB Space Open-Source Stack">
    <span>www.soar-lab.org/zh/space-stack/</span>
  </div>
</section>
