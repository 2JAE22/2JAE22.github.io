---
permalink: /projects/autoedit/
title: AutoEdit
title_ko: AutoEdit
description: Edit captions, voice and effects on one timeline, then render only the sections that changed.
description_ko: 자막, 음성, 화면 효과를 한 타임라인에서 조절하고 수정한 구간만 다시 렌더링합니다.
featured_image: /images/work/autoedit.svg
category:
  ko: 영상 편집
  en: Video editing
year: 2026
order: 8
---
{% if page.lang == 'ko' %}
## 자막 한 줄 고칠 때마다 전체 영상을 다시 만들지 않도록

AI 뉴스를 편집하면서 한 문장만 바꿔도 전체 영상을 다시 출력하는 일이 반복됐습니다. 로컬에서 실행하는 웹 편집기에 영상 구간, 자막, 효과, 내레이션, 효과음, 배경음악을 각각 조절하는 여섯 트랙을 만들었습니다.

## 바뀐 구간만 찾아내기

음성의 단어별 시각으로 자막을 배치하고 파형을 보면서 길이와 위치를 맞춥니다. 화면 효과는 WebGL로 미리 봅니다. 내보낼 때는 영상을 짧게 나누고 각 구간에 적용한 편집 내용을 비교해 이전에 출력한 부분을 재사용합니다.
{% else %}
## Fixing one subtitle without starting over

Editing AI news meant exporting the whole video every time I changed one line. I built a local web editor with six tracks for cuts, captions, visual effects, narration, sound effects and background music.

## Rendering just the changes

Word timestamps place the first captions. I adjust timing against the waveform and preview effects in WebGL. On export, the editor splits the timeline into short segments, compares the edits applied to each and reuses unchanged renders.
{% endif %}
