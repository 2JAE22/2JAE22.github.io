---
published: false
permalink: /projects/openocr/
title: OpenOCR Viewer
title_ko: OpenOCR Viewer
description: Compare recognized text with the matching line in an image or PDF. Save the document and interactive results in one offline HTML file.
description_ko: PDF나 사진에서 인식한 글자를 원본의 해당 줄과 나란히 확인하는 로컬 뷰어입니다.
featured_image: /images/work/openocr.svg
category:
  ko: 문서 인식
  en: Document AI
year: 2026
order: 7
repo: OpenOCR-Viewer
---
{% if page.lang == 'ko' %}
## 인식 결과를 검토하는 화면

글자를 잘못 읽은 곳을 찾으려면 원본과 결과를 몇 번이고 번갈아 봐야 합니다. 결과의 한 줄을 가리키면 문서에서 같은 위치를 표시하고, 클릭하면 그 위치를 고정할 수 있게 했습니다.

## 검토한 화면 그대로 저장하기

OpenOCRv2를 로컬에서 실행해 PDF, JPEG, PNG를 처리합니다. AR과 CTC 방식의 인식 결과를 비교하고, 점수가 낮은 줄부터 다시 확인할 수 있습니다. 점수는 어느 부분부터 확인할지 정할 때 쓰는 신호입니다.

이미지와 인식 결과를 HTML 파일 하나에 담아 뷰어가 없는 컴퓨터에서도 오프라인으로 검토할 수 있습니다.
{% else %}
## Reviewing recognition errors

Finding an OCR mistake used to mean looking back and forth between a document and a block of text. Hovering over a line now highlights its location on the page. Clicking pins it for closer inspection.

## Taking the review offline

The viewer runs OpenOCRv2 locally on PDF, JPEG and PNG files. I can compare AR and CTC recognition and review low-confidence lines first. Confidence scores help prioritize checks.

The HTML export embeds the source images and recognized text in one file that opens offline on another computer.
{% endif %}
