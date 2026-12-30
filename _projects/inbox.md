---
permalink: /projects/inbox/
published: false
title: Research inbox
title_ko: AI 뉴스와 논문 수집함
description: I collect new papers, AI news and posts from X in one inbox. For selected papers, the tool connects figures to the text and generates summaries in English and Korean.
description_ko: 연구기관의 새 논문과 AI 뉴스, X 게시물을 한곳에 모읍니다. 읽고 싶은 논문을 고르면 본문과 그림을 연결해 한국어와 영어로 요약합니다.
featured_image: /images/work/inbox.svg
category:
  ko: 리서치 자동화
  en: Research tools
year: 2026
order: 5
---
{% if page.lang == 'ko' %}
## 매일 확인하던 탭을 한곳에

기업의 연구 페이지와 학회 목록, Hugging Face에서 같은 논문을 여러 번 보는 일이 잦았습니다. 그래서 뉴스, 기업 논문, X를 세 화면으로 나누고, 날짜와 출처를 골라 읽을 수 있는 수집함을 만들었습니다.

## 한 논문에 여러 출처 연결하기

arXiv ID와 DOI, 원문 주소를 먼저 비교하고 제목도 대조합니다. 여러 기관이 함께 쓴 논문은 각 기관의 목록에서 찾을 수 있게 했습니다. 처음 발견한 날짜와 발표일을 따로 기록해 뒤늦게 발견한 연구도 놓치지 않게 했습니다.

## 논문 그림과 본문 연결하기

그림과 표의 번호를 본문에서 찾고 주변 문장과 절 제목을 대조합니다. 이렇게 고른 그림을 문제, 방법, 결과로 나눠 보여 줍니다. 논문을 선택해 요약을 요청하면 초록과 본문, 그림 설명을 바탕으로 한국어와 영어 요약을 함께 만듭니다.

원문과 두 언어의 요약을 함께 검색할 수 있습니다. X는 직접 요청했을 때만 게시물을 가져옵니다.

원문을 읽을 때는 [Free Highlighter AI](/ko/projects/free-highlighter/)로 이어집니다.
{% else %}
## One place for the tabs I checked every day

The same paper would turn up on a lab’s website, in conference proceedings and on Hugging Face. I built a local inbox with separate views for news, industry papers and X, with filters for date and source.

## Connecting multiple sources to one paper

I compare arXiv IDs, DOIs, source URLs and normalized titles. Papers written by multiple organizations show up under each one. I keep the date I first found a paper separate from the date it was published.

## Linking figures to the text

I match figure and table numbers to sentences and section headings in the paper. The reader groups the selected figures by problem, method and results. When I request a summary, it uses the abstract, text excerpts and captions to produce Korean and English versions.

I can search the original text and both summaries together. The inbox retrieves X posts only on request.

For a closer read, I open the paper in [Free Highlighter AI](/projects/free-highlighter/).
{% endif %}
