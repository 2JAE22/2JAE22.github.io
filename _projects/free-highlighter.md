---
permalink: /projects/free-highlighter/
title: Free Highlighter AI
title_ko: Free Highlighter AI
description: Open an arXiv PDF in Chrome, highlight passages and jump from an explanation back to the exact sentence in the paper.
description_ko: Chrome에서 arXiv PDF를 열면 전용 리더가 뜹니다. 연구 문제와 방법, 결과를 색으로 구분하고 요약에서 근거 문장으로 바로 돌아갈 수 있습니다.
featured_image: /images/work/free-highlighter.png
demo:
  path: /media/free-highlighter
  seconds: 36
category:
  ko: Chrome 확장 프로그램
  en: Chrome extension
year: 2026
order: 1
---
{% include project-demo.html %}

{% if page.lang == 'ko' %}
## 요약에서 원문으로 돌아가기

논문 요약에서 숫자를 하나 발견하면 늘 같은 질문이 생겼습니다. 어떤 조건에서 나온 수치일까? 페이지를 다시 찾는 시간을 줄이려고 Chrome에서 arXiv PDF 링크를 열면 곧바로 전용 리더가 뜨는 확장 프로그램을 만들었습니다.

문장을 드래그하면 직접 형광펜을 칠할 수 있습니다. AI 분석은 버튼을 눌렀을 때 시작합니다. 아래는 제가 쓴 [Flow-Multi](https://doi.org/10.3390/s26041120)의 내용을 짧게 풀어 쓴 예시입니다. 색을 하나 골라 해당 문장을 확인해 보세요.
{% else %}
## From a summary back to the evidence

Whenever I found a number in a summary, I wanted to know which experiment it came from. I built a Chrome extension that opens a dedicated reader when I follow an arXiv PDF link.

I can highlight a passage by hand or start an AI analysis with a click. Choose a category below to see how the colors work. The example paraphrases my paper [Flow-Multi](https://doi.org/10.3390/s26041120).
{% endif %}

<figure class="work-shot">
  <img src="/images/work/free-highlighter.png" alt="{% if page.lang == 'ko' %}Flow-Multi 초록에 표시된 연구 문제와 방법, 결과{% else %}The Flow-Multi abstract with color-coded highlights{% endif %}" width="898" height="439">
  <figcaption>{% if page.lang == 'ko' %}직접 쓴 논문과 예시 분석 결과를 사용한 리더 테스트 화면입니다.{% else %}A test of the reader using my own paper and a sample analysis.{% endif %}</figcaption>
</figure>

{% include reader-example.html %}

{% if page.lang == 'ko' %}
## Chrome 안에서 동작하는 방식

PDF.js로 원문을 표시하고 분석 결과를 페이지별 문장과 대조합니다. 요약에서 페이지 번호를 누르면 근거로 쓰인 문장으로 돌아갑니다. 원문을 그대로 둔 채 문제는 빨간색, 방법은 노란색, 결과는 파란색으로 표시합니다.

직접 칠한 표시와 분석 결과를 따로 저장합니다. 자동으로 밑줄이 그어지는 과정을 다시 보거나 속도를 바꾸고, 읽는 위치에 맞춰 페이지를 넘길 수 있습니다. 같은 논문을 다시 열면 이전 결과를 불러옵니다. 스캔본이나 복잡한 다단 편집에서는 글을 읽는 순서가 어긋날 수 있어 원문을 나란히 확인할 수 있게 했습니다.
{% else %}
## How the reader works

PDF.js displays the original paper. I match passages from the analysis against the text of each page. Selecting a page number in the summary brings the reader back to the evidence. Red marks the problem, yellow the method and blue the results.

Chrome stores manual highlights separately from analysis results and restores them when I reopen the same paper. I can replay the highlights, change the reading speed or let the page scroll along. Scans and multi-column layouts can confuse text extraction, so the original stays visible for checking.
{% endif %}
