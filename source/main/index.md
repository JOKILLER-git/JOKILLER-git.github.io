---
title: 首页
date: 2026-01-25 12:00:00
type: "home"
layout: "page"   # 视主题而定，有的主题可以用 home
---
欢迎来到我的博客！

这里可以写一些关于我的介绍或者其他自定义内容。

<!-- 方框布局 -->
<div style="display: grid; gap: 20px; margin-top: 40px;">
  <!-- 第一行：About -->
  <div style="display: grid; grid-template-columns: 1fr; gap: 20px;">
    <a href="/about/" style="padding: 30px; border: 2px solid #ddd; border-radius: 8px; text-align: center; text-decoration: none; color: #333; background: #f9f9f9; transition: all 0.3s ease;">
      <h3 style="margin: 0; font-size: 18px;">关于我</h3>
      <p style="margin: 10px 0 0 0; color: #666; font-size: 14px;">了解更多信息</p>
    </a>
  </div>
  
  <!-- 第二、三行：四个项目 -->
  <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
    <a href="/2026/01/AircraftCombat/" style="padding: 30px; border: 2px solid #ddd; border-radius: 8px; text-align: center; text-decoration: none; color: #333; background: #f9f9f9; transition: all 0.3s ease;">
      <h3 style="margin: 0; font-size: 18px;">飞机大战</h3>
      <p style="margin: 10px 0 0 0; color: #666; font-size: 14px;">AircraftCombat</p>
    </a>
    <a href="/2026/01/GlyphRunner/" style="padding: 30px; border: 2px solid #ddd; border-radius: 8px; text-align: center; text-decoration: none; color: #333; background: #f9f9f9; transition: all 0.3s ease;">
      <h3 style="margin: 0; font-size: 18px;">符文跑者</h3>
      <p style="margin: 10px 0 0 0; color: #666; font-size: 14px;">GlyphRunner</p>
    </a>
    <a href="/2026/01/PoemofBird/" style="padding: 30px; border: 2px solid #ddd; border-radius: 8px; text-align: center; text-decoration: none; color: #333; background: #f9f9f9; transition: all 0.3s ease;">
      <h3 style="margin: 0; font-size: 18px;">鸟之诗</h3>
      <p style="margin: 10px 0 0 0; color: #666; font-size: 14px;">PoemofBird</p>
    </a>
    <a href="/2026/01/SpellDual/" style="padding: 30px; border: 2px solid #ddd; border-radius: 8px; text-align: center; text-decoration: none; color: #333; background: #f9f9f9; transition: all 0.3s ease;">
      <h3 style="margin: 0; font-size: 18px;">咒语对决</h3>
      <p style="margin: 10px 0 0 0; color: #666; font-size: 14px;">SpellDual</p>
    </a>
  </div>
  
  <!-- 第四行：Resume -->
  <div style="display: grid; grid-template-columns: 1fr; gap: 20px;">
    <a href="/resume/" style="padding: 30px; border: 2px solid #ddd; border-radius: 8px; text-align: center; text-decoration: none; color: #333; background: #f9f9f9; transition: all 0.3s ease;">
      <h3 style="margin: 0; font-size: 18px;">我的简历</h3>
      <p style="margin: 10px 0 0 0; color: #666; font-size: 14px;">查看详情</p>
    </a>
  </div>
</div>
