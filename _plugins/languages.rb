# Keep historical links in English. Build a Korean counterpart for each
# translated page, without duplicating entries in the project/award lists.
module Portfolio
  class Languages < Jekyll::Generator
    priority :high

    def generate(site)
      originals = site.pages + %w[pages projects awards].flat_map { |name| site.collections.fetch(name).docs }
      originals.select { |item| item.data["title_ko"] }.each do |item|
        en_url = item.url
        ko_url = "/ko#{en_url}"
        item.data.merge!("lang" => "en", "en_url" => en_url, "ko_url" => ko_url)
        path = item.relative_path.sub(%r{^/}, "")
        translated_path = site.in_source_dir("_translations", path)
        copy = Jekyll::PageWithoutAFile.new(site, site.source, File.join("ko", File.dirname(path)), File.basename(path))
        copy.content = File.file?(translated_path) ? File.read(translated_path, encoding: "UTF-8") : item.content
        copy.data = item.data.merge("lang" => "ko", "permalink" => ko_url)
        %w[title subtitle description].each do |key|
          copy.data[key] = item.data["#{key}_ko"] if item.data["#{key}_ko"]
        end
        site.pages << copy
      end
    end
  end
end
