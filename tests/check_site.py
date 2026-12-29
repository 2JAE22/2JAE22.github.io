"""Check the Jekyll output before a Pages deployment. No third-party packages."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit

ROOT = Path("_site")
ORIGIN = "https://2jae22.github.io"


def check(condition, message):
    if not condition:
        raise ValueError(message)


class Document(HTMLParser):
    def __init__(self, file):
        super().__init__()
        self.file = file
        self.links = []
        self.ids = set()
        self.canonical = ""
        self.lang = ""
        self.alternates = {}
        self.headings = 0
        self.feed(file.read_text(encoding="utf-8"))

    def handle_starttag(self, tag, attrs):
        data = dict(attrs)
        if tag == "html":
            self.lang = data.get("lang")
        if tag == "h1":
            self.headings += 1
        if tag == "img":
            check("alt" in data, f"Missing image alt in {self.file}")
        if "id" in data:
            check(data["id"] not in self.ids, f"Duplicate id in {self.file}: {data['id']}")
            self.ids.add(data["id"])
        if tag == "link" and data.get("rel") == "canonical":
            self.canonical = data["href"]
        if tag == "link" and data.get("rel") == "alternate":
            self.alternates[data["hreflang"]] = data["href"]
        for attr in ("src", "href", "poster"):
            if attr in data:
                link = data[attr]
                check(link and "\\" not in link, f"Bad {attr} in {self.file}")
                self.links.append(link)


def resolve(url):
    path = ROOT / unquote(urlsplit(url).path).lstrip("/")
    if path.is_dir():
        return path / "index.html"
    if not path.suffix:
        return path.with_suffix(".html")
    return path


def main():
    pages = {file: Document(file) for file in ROOT.rglob("*.html")}
    count = 0
    for file, doc in pages.items():
        check(doc.headings == 1, f"Expected one h1 in {file}")
        check(doc.lang in ("ko", "en"), f"Missing language in {file}")
        check(doc.canonical.startswith(ORIGIN + "/") and resolve(doc.canonical) == file,
              f"Wrong canonical URL in {file}")
        for lang in ("ko", "en"):
            translated = pages.get(resolve(doc.alternates[lang]))
            check(translated and translated.lang == lang and translated.alternates == doc.alternates,
                  f"Wrong language pair in {file}")
        for link in doc.links:
            url = urljoin(doc.canonical, link)
            if not url.startswith(ORIGIN + "/"):
                continue
            target = resolve(url)
            check(target.is_file() and target.stat().st_size, f"{file} links to missing or empty {target}")
            fragment = unquote(urlsplit(url).fragment)
            if fragment and target in pages:
                check(fragment in pages[target].ids, f"{file} links to missing #{fragment} in {target}")
            count += 1
    for prefix in ("", "en/"):
        home = pages[ROOT / prefix / "index.html"]
        check({"projects", "news", "publications", "profile"} <= home.ids,
              f"Missing home sections in {home.file}")
    print(f"Checked {len(pages)} HTML documents and {count} local references.")


if __name__ == "__main__":
    main()
