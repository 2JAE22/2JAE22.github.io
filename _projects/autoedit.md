---
permalink: /projects/autoedit/
title: AI Studio
title_ko: AI 스튜디오
description: I built a video editor for my own projects. I can reopen a saved edit, change text in the preview and compare it with the original.
description_ko: 제가 쓰려고 만든 영상 편집기입니다. 저장해 둔 작업을 다시 열어 화면 속 글자를 고치고 원본과 비교할 수 있습니다.
featured_image: /images/work/autoedit.svg
demo:
  path: /media/ai-studio
  seconds: 30
category:
  ko: 영상 편집 · 미배포
  en: Video editor · Unreleased
year: 2026
order: 8
---
{% include project-demo.html %}

{% if page.lang == 'ko' %}
## 다 만든 영상에서 가격만 바꾸려면

[Hangul to X](/ko/projects/hangul-to-x/) 소개 영상을 다 만든 뒤 가격이 4.59달러에서 3.33달러로 바뀌었습니다. 마지막 장면의 커피잔과 움직임은 그대로 두고 숫자만 고치고 싶었습니다.

AI 뉴스를 편집할 때도 자막 한 줄 때문에 예전 작업을 다시 여는 일이 잦았습니다. 그래서 제 컴퓨터에서 쓰려고 만든 영상 편집기가 **AI 스튜디오**입니다. 아직 배포하지 않았습니다.

## MP4를 열면 작업하던 타임라인으로

이전에 내보낸 MP4를 열면 AI 스튜디오가 컴퓨터에 저장된 원본 프로젝트를 찾습니다. 이 영상에서는 12개 장면, 69개 레이어와 카메라 키프레임 70개를 그대로 불러왔습니다. 화면 속 글자를 따로 고치려면 MP4에 연결된 작업 파일이 남아 있어야 합니다.

27초 지점에서 가격을 더블클릭해 새 금액을 입력했습니다. ‘원본 비교’로 바뀐 부분을 확인하고, 세로 쇼츠 화면에서도 글자가 잘 보이는지 살펴봤습니다. 수정본은 새 MP4로 내보내고 자막과 챕터도 함께 저장했습니다.
{% else %}
## One price change after export

After I finished the [Hangul to X](/projects/hangul-to-x/) demo, the price changed from $4.59 to $3.33. I wanted to update the number in the last shot and keep the coffee cup animation exactly as it was.

I often went back to my AI news videos to fix a single caption, too. I built **AI Studio** for those edits. It runs on my computer and I haven’t released it publicly.

## From an MP4 back to the timeline

When I open a previous export, AI Studio looks for its original project on my computer. In this case it restored 12 scenes, 69 layers and 70 camera keyframes. Editing individual text layers requires the saved project files.

At 0:27, I double-clicked the price in the preview and typed the new amount. I compared the two versions, checked the vertical Shorts preview and exported a separate MP4 along with captions and chapter markers.
{% endif %}
