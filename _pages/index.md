---
permalink: /
title: Jaegun Lee
title_ko: 이재건
subtitle: M.S., Graduate School of Data Science, Kyungpook National University
subtitle_ko: 경북대학교 데이터사이언스대학원 석사
description: Jaegun Lee’s research in computer vision and generative AI, apps, Chrome extensions and tools for reading and explaining papers.
description_ko: 이재건의 컴퓨터 비전과 생성형 AI 연구, 직접 만든 앱과 Chrome 확장 프로그램, 논문을 읽고 소개하는 도구를 기록합니다.
featured_image: /images/about/banner_image.jpg
---
{% include locale.html %}
{% include home/intro.html %}

<div class="research-interests">
  {% if lang == "ko" %}
  <p>주요 연구 관심사는 다음 두 가지입니다.</p>
  <p><strong>1. 강화학습과 모델 후학습</strong></p>
  <p><strong>2. 생성형 AI와 컴퓨터 비전</strong></p>
  <p>앞으로는 논문에서 발견한 아이디어를 직접 앱으로 구현해 보고 싶습니다. 제가 만든 도구로 다른 사람도 자신의 생각을 쉽게 표현하고 공유할 수 있으면 좋겠습니다.</p>
  {% else %}
  <p>My main research interests are</p>
  <p><strong>1. Reinforcement learning and post-training</strong></p>
  <p><strong>2. Generative AI and computer vision</strong></p>
  <p>I want to turn ideas I find in papers into apps that people can try for themselves. My goal is to help others create and share their own ideas more easily.</p>
  {% endif %}
</div>

<div class="profile-links">
  <a href="{{ root }}/cv/" class="button button--medium"><i class="fa fa-file-lines" aria-hidden="true"></i> {% if lang == 'ko' %}이력서{% else %}CV{% endif %}</a>
  <a href="/pdf/portfolio.pdf" class="button button--medium" target="_blank" rel="noopener"><i class="fa fa-file-pdf" aria-hidden="true"></i> {% if lang == 'ko' %}포트폴리오{% else %}Portfolio{% endif %}</a>
  <a href="mailto:leejken530@knu.ac.kr" class="button button--medium"><i class="fa fa-envelope" aria-hidden="true"></i> {% if lang == 'ko' %}이메일{% else %}E-mail{% endif %}</a>
  <a href="https://github.com/2JAE22?tab=repositories" class="button button--medium" target="_blank" rel="noopener"><i class="fa-brands fa-github" aria-hidden="true"></i> GitHub</a>
</div>

- {% if lang == "ko" %}이메일{% else %}Email{% endif %} [leejken530@knu.ac.kr](mailto:leejken530@knu.ac.kr)

<hr>

{% include home/news.html %}

<hr>

{% include home/education.html %}

<hr>

{% include home/publications.html %}

<hr>

{% include home/awards.html %}

<hr>

{% include home/activities.html %}

<hr>

{% include home/skills.html %}

<hr>

<p class="last-updated">{% if lang == 'ko' %}마지막 수정일 {{ site.time | date: "%Y년 %-m월 %-d일" }}{% else %}Last updated {{ site.time | date: "%B %-d, %Y" }}{% endif %}</p>
