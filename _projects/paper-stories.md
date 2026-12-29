---
permalink: /projects/paper-stories/
title: From papers to Instagram slides and PDF walkthroughs
title_ko: 논문에서 인스타그램 카드와 PDF 해설 영상까지
description: Turn passages from papers and X posts into Instagram slides and narrated videos that follow the original PDF.
description_ko: 논문과 X 글에서 고른 대목을 인스타그램 카드와 PDF 해설 영상으로 만듭니다.
featured_image: /images/work/paper-stories.svg
category:
  ko: 콘텐츠 제작 자동화
  en: Content automation
year: 2026
order: 2
---
{% if page.lang == 'ko' %}
## 한 편의 논문을 세 장으로

논문에서 말하고 싶은 내용을 고른 뒤 한 장에 한 가지 질문만 남깁니다. 첫 장에는 문제, 다음 장에는 연구자가 시도한 방법, 마지막 장에는 결과와 출처를 넣습니다. 아래는 제가 쓴 [Flow-Multi](https://doi.org/10.3390/s26041120)를 이 방식으로 소개하는 예시입니다.
{% else %}
## A paper in three slides

I pick a few passages and give each slide one job. The first poses a question, the second explains the method, and the last shows the result and its source. Here’s how I’d introduce my own paper, Flow-Multi.
{% endif %}

{% include story-example.html %}

{% if page.lang == 'ko' %}
## PDF를 따라가는 해설 영상

원문에서 대본에 쓸 구절을 고르면 페이지의 문장 위치와 내레이션 시각을 하나의 타임라인에 기록합니다. 음성이 해당 구절을 읽을 때 화면이 이동하고 밑줄이 그어집니다. X 장문 게시물에도 같은 방식을 적용했습니다.

Python으로 문서와 음성을 정리하고, JavaScript로 각 프레임의 SVG를 그립니다. FFmpeg로 영상을 출력합니다. 문장과 시간을 분리해 두어서 밑줄이나 확대 위치만 바꿀 때는 녹음을 다시 할 필요가 없습니다.

인스타그램용 작업에서는 그림과 글자를 별도 레이어로 두고, 업로드용 이미지와 수정용 파일을 함께 내보냅니다. 게시 전에는 수치가 나온 조건과 출처를 원문에서 한 번 더 확인합니다.
{% else %}
## A video that follows the PDF

I map selected passages to their positions on the page and the timing of the narration. As a sentence is read, the page scrolls to it and an underline follows the voice. The same approach works for long posts on X.

Python prepares the document and audio. JavaScript draws SVG frames, and FFmpeg renders the video. Keeping the timing separate lets me adjust an underline or zoom without recording the voice again.

For Instagram, I keep illustrations and text on separate layers and export editable files alongside the finished images. Before posting, I check the numbers and experimental conditions against the source.
{% endif %}
