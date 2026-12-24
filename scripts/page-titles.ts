// The project documents are plain Markdown without front matter, so Quarto uses
// each file name as the browser title. Use the page's first heading instead.
const site = "AI-ready water data";
const files = (Deno.env.get("QUARTO_PROJECT_OUTPUT_FILES") ?? "").split("\n");

for (const file of files.filter((f) => f.endsWith(".html"))) {
  const html = await Deno.readTextFile(file);
  const heading = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1].replace(/<[^>]+>/g, "").trim();
  const fromFileName = file.split(/[\\/]/).pop()!.replace(/\.html$/, "").toLowerCase();
  if (!heading || !html.includes(`<title>${fromFileName} – ${site}</title>`)) continue;
  const title = `${heading} – ${site}`;
  await Deno.writeTextFile(
    file,
    html
      .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${title}</title>`)
      .replace(/(<meta (?:property="og|name="twitter):title" content=")[^"]*/g, (_, p) => p + title.replace(/"/g, "&quot;")),
  );
}
