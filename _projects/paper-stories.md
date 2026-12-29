---
permalink: /projects/paper-stories/
title: From papers to Instagram slides and PDF walkthroughs
title_ko: 논문에서 인스타그램 카드와 PDF 해설 영상까지
description: Turn passages from papers and X posts into Instagram slides and narrated videos that follow the original PDF.
description_ko: 논문과 X 글에서 고른 대목을 인스타그램 카드와 PDF 해설 영상으로 만듭니다.
featured_image: /images/work/paper-stories.svg
demo:
  path: /media/paper-stories
  seconds: 32
category:
  ko: 콘텐츠 제작 자동화
  en: Content automation
year: 2026
order: 2
---
{% include project-demo.html %}

{% if page.lang == 'ko' %}
## 만화 작업실에서 논문 한 편을 세 컷으로

“로봇 두 대만 그려 줘.” 그런데 그림에는 세 대가 있습니다. 제가 쓴 논문 [Flow-Multi](https://doi.org/10.3390/s26041120)가 다룬 문제를 이렇게 첫 컷에 담았습니다. 두 번째 컷에는 그림을 평가한 기준을, 마지막 컷에는 실험 결과와 출처를 넣었습니다.

이런 인스타그램 만화를 만들려고 **만화 작업실**을 개발했습니다. 태블릿에서 논문 출처를 확인하고 말풍선을 끌어다 놓은 뒤, 두 번 눌러 대사를 씁니다. 내보내면 인스타그램에 올릴 정사각형 JPG와 원화·말풍선·글자를 따로 수정할 수 있는 PSD가 함께 저장됩니다.
{% else %}
## One paper in three panels with Instatoon Studio

“Draw two robots.” The picture shows three. That’s how I introduce the problem behind my paper, [Flow-Multi](https://doi.org/10.3390/s26041120). The second panel shows how we evaluated images. The third gives the result and links back to the paper.

I built **Instatoon Studio** to make comics like this for Instagram. On a tablet, I can check the source, drag a speech bubble into place and double-tap to write the dialogue. Each panel exports as a square JPG for Instagram and a PSD with separate layers for the art, bubbles and text.
{% endif %}

{% include story-example.html %}

{% if page.lang == 'ko' %}
## PDF를 따라가는 해설 영상

원문에서 대본에 쓸 구절을 고르면 페이지의 문장 위치와 내레이션 시각을 하나의 타임라인에 기록합니다. 음성이 해당 구절을 읽을 때 화면이 이동하고 밑줄이 그어집니다. X 장문 게시물에도 같은 방식을 적용했습니다.

Python으로 문서와 음성을 정리하고, JavaScript로 각 프레임의 SVG를 그립니다. FFmpeg로 영상을 출력합니다. 문장과 시간을 분리해 두어서 밑줄이나 확대 위치만 바꿀 때는 녹음을 다시 할 필요가 없습니다.

게시 전에는 수치가 나온 조건과 출처를 원문에서 한 번 더 확인합니다.
{% else %}
## A video that follows the PDF

I map selected passages to their positions on the page and the timing of the narration. As a sentence is read, the page scrolls to it and an underline follows the voice. The same approach works for long posts on X.

Python prepares the document and audio. JavaScript draws SVG frames, and FFmpeg renders the video. Keeping the timing separate lets me adjust an underline or zoom without recording the voice again.

Before posting, I check the numbers and experimental conditions against the source.
{% endif %}
