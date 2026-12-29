# Emit static English pages while retaining the original Korean URLs.
# Only originals belong to the collections, so lists never contain duplicates.
module Portfolio
  class Languages < Jekyll::Generator
    priority :high

    def generate(site)
      originals = site.pages + %w[pages projects awards].flat_map { |key| site.collections[key].docs }
      originals.each do |source|
        next unless source.data["title_en"]

        source.data["korean_url"] = source.url
        # Liquid caches templates by source path. Keep each index.html distinct.
        directory = File.join("en", File.dirname(source.relative_path))
        english = Jekyll::PageWithoutAFile.new(site, site.source, directory, File.basename(source.path))
        english.content = source.content
        english.data = source.data.merge(
          "lang" => "en",
          "permalink" => "/en#{source.url}",
          "title" => source.data.fetch("title_en"),
          "description" => source.data.fetch("description_en")
        )
        site.pages << english
      end
    end
  end
end
