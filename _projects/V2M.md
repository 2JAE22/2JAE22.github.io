---
title: 영상에 맞춘 배경음악 생성
title_en: Video to background music
description: 장면을 설명하는 문장을 만들고 그 문장을 바탕으로 영상에 어울리는 배경음악을 생성했습니다.
description_en: A pipeline that describes a scene in words and uses the description to generate a soundtrack.
category: { ko: 멀티모달 AI, en: Multimodal AI }
year: 2025
order: 10
repo: Video-to-BackgroundMusic
pdf: /paper/ASK_2025_Video-to-Music/PDF_ASK_Video-to-Music.pdf
demo: /projects/CV/Video-to-BackgroundMusic/
---
{% include locale.html %}
{% if lang == 'ko' %}
## 영상과 음악을 잇는 문장

VideoLLaMA3가 영상 속 행동과 장면의 분위기를 글로 설명하면, YuE가 이 문장을 조건으로 음악을 생성합니다. 두 모델 사이의 문장을 직접 확인할 수 있어 장면이 어떻게 해석됐는지 살펴볼 수 있습니다.

권태준, 최장훈과 함께 진행한 연구로 ASK 2025에서 발표했습니다.
{% else %}
## A caption between the video and the music

VideoLLaMA3 describes the action and mood of a scene. YuE uses that caption to generate music. Reading the intermediate text lets us inspect how the model interpreted the scene.

I worked with Taejun Kwon and Janghoon Choi on this project for ASK 2025.
{% endif %}

![VideoLLaMA3 → YuE](/images/projects/V2M/ASK_Video.png)

## {{ t.demo }}

<div class="clips">
  <b>{{ t.original }}</b><b>{{ t.output }}</b>
  {% for n in (1..4) %}
  <video controls preload="none" playsinline aria-label="{{ t.demo }} {{ n }}" src="/images/projects/V2M/video{{ n }}.mp4"></video>
  {% endfor %}
</div>

[{{ t.demo }} · 7]({{ root }}/projects/CV/Video-to-BackgroundMusic/)
