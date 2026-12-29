# 이재건 · Jaegun Lee

[한국어 홈페이지](https://2jae22.github.io/) · [English site](https://2jae22.github.io/en/) · [프로젝트](https://2jae22.github.io/projects/) · [연구 논문](https://2jae22.github.io/#publications)

Jekyll로 한국어와 영어 페이지를 함께 만듭니다. 영어 버전은 같은 주소 앞에 `/en`이 붙습니다. 브라우저의 언어 선택과 화면 모드는 각 기기에 저장됩니다. 첫 방문에는 한국어와 기기의 화면 모드를 사용합니다.

## 내용 수정

| 항목 | 파일 |
| --- | --- |
| 첫 화면, 근황, 앞으로의 계획 | [홈](./_pages/index.html) |
| 메뉴와 공통 문구 | [UI 번역](./_data/ui.yml) |
| 프로젝트, 수상 | [프로젝트](./_projects/) · [수상](./_awards/) |
| 논문, DOI, 포스터와 코드 | [연구 목록](./_data/publications.yml) |
| 학력과 기술, 이력서 | [공통 이력](./_includes/education.html) · [이력서](./_pages/cv.html) |
| 스타일과 상호작용 | [CSS](./css/portfolio.css) · [JavaScript](./js/portfolio.js) |

새 프로젝트는 [DepthCam](./_projects/depthcam.md)처럼 `_projects/` 안에 마크다운 파일로 추가합니다. `permalink`는 기존 주소와 겹치지 않게 정합니다. `title`과 `description`은 한국어로, `title_en`과 `description_en`은 영어로 씁니다. 본문은 `page.lang`을 기준으로 나눕니다. `order` 값이 작을수록 앞에 표시됩니다. 홈에 노출할 때는 `featured: true`와 [미리보기](./_includes/work.html)의 `art`를 함께 지정합니다.

[언어 생성기](./_plugins/languages.rb)가 영어 페이지를 만듭니다. 생성 결과인 `_site/`를 직접 편집할 필요가 없습니다. PDF와 시연 영상 주소는 양쪽 언어에서 공통으로 사용합니다.

## 로컬에서 확인

Ruby 3.3, Bundler, Python 3이 필요합니다. Linux에서는 Ruby 개발 헤더와 C/C++ 빌드 도구가 필요할 수 있습니다. 배포판에 따라 `bundle` 명령은 `bundle3.3`입니다.

```sh
bundle install
bundle exec jekyll build
python3 tests/check_site.py
bundle exec jekyll serve
```

[로컬 한국어](http://127.0.0.1:4000/)와 [로컬 영어](http://127.0.0.1:4000/en/)에서 메뉴, 다크 모드, 사진 비교와 모바일 줄바꿈을 확인합니다. GitHub Actions는 `main`에 변경이 올라오면 두 언어의 문서, 링크, 본문 위치와 파일을 검사한 뒤 Pages에 배포합니다.

웹 이력서는 공통 데이터를 읽어 빌드할 때마다 갱신됩니다. 다운로드용 PDF는 [한국어](https://2jae22.github.io/cv/)와 [영어](https://2jae22.github.io/en/cv/) 이력서를 A4로 인쇄해 각각 `pdf/cv-ko.pdf`, `pdf/cv.pdf`에 저장합니다. 두 쪽의 링크가 공개 주소를 가리키는지 확인합니다.

## 자료

- 기존 홈페이지의 강변 사진을 DepthCam으로 분석해 [깊이 지도](./images/work/river-depth.png)를 만들었습니다. [Depth Anything V2 Small](https://github.com/DepthAnything/Depth-Anything-V2)과 ONNX Runtime을 사용했습니다. 홈페이지에는 비교용 결과만 들어 있습니다.
- [Pretendard 1.3.9](https://github.com/orioncactus/pretendard) 웹 서브셋은 [SIL Open Font License](./webfonts/pretendard/LICENSE.txt)를 따릅니다.
