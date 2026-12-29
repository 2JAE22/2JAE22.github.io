---
title: "Video to background music"
title_ko: "영상에 맞춘 배경음악 생성"
description: "A pipeline that describes a scene in words and uses the description to generate a soundtrack."
description_ko: "장면을 설명하는 문장을 만들고 그 문장을 바탕으로 영상에 어울리는 배경음악을 생성했습니다."
featured_image: "/images/projects/V2M/ASK_Video.png"
start_date: '2025-04-08'
end_date: '2025-05-28'
last_modified_at: '2025-05-29 22:00:00'
---
![V2M](/images/projects/V2M/ASK_Video.png)

👉 [Paper](/paper/ASK_2025_Video-to-Music/PDF_ASK_Video-to-Music.pdf)
<br>
👉 [Project Page](/projects/CV/Video-to-BackgroundMusic/)


## Abstract

We built a pipeline to describe a video and generate background music that fits the scene and its mood.

## Introduction

We used a caption as the connection between the model that interprets the video and the model that generates its soundtrack. This lets us evaluate each step separately.

## Method

VideoLLaMA3 describes the scene, atmosphere and emotion in words. YuE uses this description to generate music, which we combine with the original frames.

<!-- Method image placeholder -->
<div style="width:100%; text-align:center; margin:24px 0;">
  <img src="/images/projects/V2M/ASK_Video.png"
       alt="Overview of the proposed method"
       style="max-width:100%; height:auto; border-radius:8px; box-shadow:0 4px 12px rgba(0,0,0,0.1);" />
  <p style="font-size:0.9em; color:#666; margin-top:8px;">
    Figure. Overall architecture of the proposed framework.
  </p>
</div>

<br/>

### Result

We evaluate our approach through qualitative results that demonstrate the effectiveness of the proposed framework.
The following examples illustrate representative outputs under different conditions.

<div style="width:100%; margin:24px 0;">

  <!-- Column headers -->
  <div style="display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:16px; margin-bottom:8px;">
    <div style="text-align:center; font-weight:600;">Before</div>
    <div style="text-align:center; font-weight:600;">After</div>
  </div>

  <!-- Video grid -->
  <div style="display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:16px;">

    <!-- Row 1 -->
    <video controls preload="none" playsinline style="width:100%; border-radius:8px;">
      <source src="/images/projects/V2M/video1.mp4" type="video/mp4">
    </video>

    <video controls preload="none" playsinline style="width:100%; border-radius:8px;">
      <source src="/images/projects/V2M/video2.mp4" type="video/mp4">
    </video>

    <!-- Row 2 -->
    <video controls preload="none" playsinline style="width:100%; border-radius:8px;">
      <source src="/images/projects/V2M/video3.mp4" type="video/mp4">
    </video>

    <video controls preload="none" playsinline style="width:100%; border-radius:8px;">
      <source src="/images/projects/V2M/video4.mp4" type="video/mp4">
    </video>

  </div>
</div>
