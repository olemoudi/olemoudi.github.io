// Filters the home page's list of posts. The query lives in ?q=.
(() => {
  const box = document.getElementById("search");
  const input = document.getElementById("q");
  const status = document.getElementById("search-status");
  const years = [...document.querySelectorAll("#posts .year")];
  let index;

  const plain = (text) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

  function loadIndex() {
    index ??= fetch("/search.json")
      .then((response) => {
        if (!response.ok) throw new Error(`search.json: ${response.status}`);
        return response.json();
      })
      .then((posts) => new Map(posts.map((post) => [post.url, plain(post.text)])));
    return index;
  }

  function show(matches) {
    for (const year of years) {
      let visible = 0;
      for (const item of year.querySelectorAll("li")) {
        item.hidden = !matches(item.querySelector("a").getAttribute("href"));
        if (!item.hidden) visible++;
      }
      year.hidden = visible === 0;
    }
  }

  async function search() {
    const query = input.value.trim();
    const words = plain(query).split(/\s+/).filter(Boolean);
    if (!words.length) {
      status.textContent = "";
      show(() => true);
      return;
    }
    let texts;
    try {
      texts = await loadIndex();
    } catch (error) {
      console.error(error);
      index = undefined; // the next letter tries again
      show(() => true);
      status.textContent = "The search index did not load. Showing all posts.";
      return;
    }
    if (input.value.trim() !== query) return; // a newer search is on its way
    let count = 0;
    show((url) => {
      const found = words.every((word) => (texts.get(url) ?? "").includes(word));
      if (found) count++;
      return found;
    });
    status.textContent = count === 0 ? `No posts contain “${query}”.` : count === 1 ? "1 post" : `${count} posts`;
  }

  function readUrl() {
    input.value = new URLSearchParams(location.search).get("q") ?? "";
    search();
  }

  input.addEventListener("input", () => {
    const url = new URL(location.href);
    const query = input.value.trim();
    if (query) url.searchParams.set("q", query);
    else url.searchParams.delete("q");
    history.replaceState(null, "", url);
    search();
  });
  input.addEventListener("focus", () => loadIndex().catch(() => { index = undefined; }), { once: true });
  addEventListener("popstate", readUrl);

  box.hidden = false;
  readUrl();
})();
