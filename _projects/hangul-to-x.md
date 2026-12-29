---
permalink: /projects/hangul-to-x/
title: Hangul to X
title_ko: Hangul to X
description: Draft in Korean and refine the English translation inside the X composer.
description_ko: X에서 한국어로 초안을 쓰고 같은 작성창에서 영어 표현을 다듬는 Chrome 확장 프로그램입니다.
featured_image: /images/work/hangul-to-x.png
demo:
  path: /media/hangul-to-x
  seconds: 29
  original_lang: ko
category:
  ko: Chrome 확장 프로그램
  en: Chrome extension
year: 2026
order: 3
repo: hangul-to-x
---
{% include project-demo.html %}

{% if page.lang == 'ko' %}
## 작성창을 떠나지 않고 번역하기

X에서 영어로 답글을 쓸 때마다 번역 창을 오가야 했습니다. 게시물, 답글, 인용문 작성창에 EN 버튼을 붙여 그 자리에서 문장을 바꿀 수 있게 했습니다. 문장 일부만 선택하면 그 부분의 제안과 원문을 비교한 뒤 적용할 수 있습니다.

![같은 작성창에서 한국어 초안을 영어로 바꾼 예시](/images/work/hangul-to-x.png)

## 번역과 게시 사이

표현이 의도와 다르면 한국어로 맥락을 덧붙여 다른 제안을 받거나 원문으로 돌아갑니다. 번역이 끝나도 글은 초안으로 남습니다. 게시 버튼은 작성자가 직접 누릅니다.

Chrome 확장 프로그램과 사용자 컴퓨터에서 실행하는 연결 도우미를 분리했습니다. 도우미는 사용자가 로그인한 Codex CLI로 요청을 보냅니다. 영상에 나온 확장 프로그램 가격에 Codex 사용료는 포함되지 않습니다. GitHub에는 연결 도우미와 설치 안내를 공개했습니다.
{% else %}
## Translating where I write

I used to switch tabs every time I wanted to reply in English on X. I added an EN button inside the composers for posts, replies and quotes. When I select just one passage, I can compare the proposed wording with the original before applying it.

![An example of a Korean draft and the English suggestion in the composer](/images/work/hangul-to-x.png)

## Keeping the writer in control

If a suggestion misses the point, I can explain what I meant in Korean, request another version or restore the original text. The translation stays in the draft until I choose to post.

The Chrome extension communicates with a companion app running on the writer’s machine. It sends requests through the writer’s own Codex CLI account. The extension price shown in the video excludes Codex usage. The companion and setup instructions are on GitHub.
{% endif %}
