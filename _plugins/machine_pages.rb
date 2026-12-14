# One page per typewriter in _data/typewriters.yml (a generated file, not edited here).
# A written-up page in _typewriters/ with the same serial is used when it exists;
# the rest get a page made from the data. A photo shows up by itself once it is at
#   assets/img/2026/typewriters/<page name>/main.jpg   (small.jpg next to it, optional)
# Also makes the category and monthly archive pages of the blog.
module Workshop
  class MachinePages < Jekyll::Generator
    priority :high
    def generate(site)
      docs = site.collections["typewriters"].docs
      seen = {}
      list = site.data["typewriters"].sort_by { |m| [m["manufacturer"].to_s.downcase, m["model"].to_s.downcase, m["year"].to_s, m["serial_number"].to_s] }
      list.each do |m|
        name = [m["manufacturer"], m["model"]].reject { |x| x.to_s.empty? }.join(" ")
        doc = docs.find { |d| d.data["serial"] && d.data["serial"].to_s == m["serial_number"].to_s }
        slug = doc ? doc.basename_without_ext : Jekyll::Utils.slugify([name, m["serial_number"]].compact.join(" "))
        seen[slug] = (seen[slug] || 0) + 1
        slug += "-#{seen[slug]}" if seen[slug] > 1
        dir = "assets/img/2026/typewriters/#{slug}/"
        m["name"] = name
        m["url"] = "/collections/typewriters/#{slug}/"
        m["photo"] = "/#{dir}main.jpg" if File.exist?(File.join(site.source, dir, "main.jpg"))
        m["photo_small"] = File.exist?(File.join(site.source, dir, "small.jpg")) ? "/#{dir}small.jpg" : m["photo"]
        if doc
          page = doc
          page.data["layout"] = "machine"
        else
          page = Jekyll::PageWithoutAFile.new(site, site.source, "collections/typewriters/#{slug}", "index.html")
          page.data.merge!("layout" => "machine", "title" => name)
          page.content = ""
          site.pages << page
        end
        page.data["machine"] = m
      end
      list.each_with_index do |m, i|
        if i > 0 then m["prev_url"], m["prev_name"] = list[i - 1]["url"], list[i - 1]["name"] end
        if list[i + 1] then m["next_url"], m["next_name"] = list[i + 1]["url"], list[i + 1]["name"] end
      end
      site.data["machines_sorted"] = list

      posts = site.posts.docs.reject { |p| p.data["hidden"] }.sort_by(&:date).reverse
      site.data["topics"] = group(site, posts, "topics", "Category") { |p| p.data["topic"] }
      site.data["months"] = group(site, posts, "archive", "Archive") { |p| p.date.strftime("%B %Y") }
    end

    def group(site, posts, dir, label)
      posts.group_by { |p| yield p }.reject { |k, _| k.nil? }.map do |k, ps|
        page = Jekyll::PageWithoutAFile.new(site, site.source, "#{dir}/#{Jekyll::Utils.slugify(k)}", "index.html")
        page.data.merge!("layout" => "list", "title" => "#{label}: #{k}", "posts" => ps, "sitemap" => false)
        page.content = ""
        site.pages << page
        { "name" => k, "url" => "/#{dir}/#{Jekyll::Utils.slugify(k)}/", "count" => ps.size }
      end
    end
  end
end

# Notes to self in the sources (PHOTO NEEDED ...) stay out of the published pages.
Jekyll::Hooks.register [:pages, :documents], :post_render do |item|
  if item.output_ext == ".html" && !item.relative_path.to_s.start_with?("share/", "/share/")
    item.output = item.output.gsub(/<!--(?!\[if).*?-->/m, "")
  end
end
