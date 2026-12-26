const $ = (id) => document.getElementById(id);
const poke = "https://pokeapi.co/api/v2/pokemon/";
async function json(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(r.status === 404 ? "Not found" : "Request failed");
  return r.json();
}
function node(tag, text, parent, cls = "") {
  const el = document.createElement(tag);
  el.textContent = text;
  el.className = cls;
  parent.append(el);
  return el;
}
function loading(el) {
  el.replaceChildren();
  node("div", "", el, "spinner");
}
function error(el, message) {
  el.replaceChildren();
  node("p", message, el, "error");
}
const colors = {
  electric: "#eab308",
  fire: "#ef6519",
  water: "#3282c4",
  grass: "#16a34a",
  poison: "#9333ea",
  normal: "#64748b",
};
function artwork(p) {
  return (
    p.sprites.other["official-artwork"].front_default || p.sprites.front_default
  );
}
let team = [];
function drawTeam() {
  $("team").replaceChildren();
  for (const p of team) {
    const b = node("button", p.name + " ×", $("team"));
    b.onclick = () => {
      team = team.filter((x) => x.id !== p.id);
      drawTeam();
    };
  }
}
function showPokemon(p) {
  $("pokemon").replaceChildren();
  const card = node("div", "", $("pokemon"), "card");
  card.style.setProperty("--type", colors[p.types[0].type.name] || "#64748b");
  const img = node("img", "", card);
  img.src = artwork(p);
  img.alt = p.name;
  node("h3", p.name + " #" + p.id, card);
  node("p", p.types.map((t) => t.type.name).join(", "), card);
  p.stats.forEach((s) => {
    const row = node("div", "", card, "stat");
    node("span", s.stat.name, row);
    const bar = node("progress", "", row);
    bar.max = 255;
    bar.value = s.base_stat;
    node("span", s.base_stat, row);
  });
  node("button", "Add to team", card).onclick = () => {
    if (team.length < 6 && !team.some((x) => x.id === p.id)) {
      team.push(p);
      drawTeam();
    }
  };
}
$("pokeForm").onsubmit = async (e) => {
  e.preventDefault();
  const name = $("pokeName").value.trim().toLowerCase();
  if (!name) return error($("pokemon"), "Enter a Pokémon name.");
  loading($("pokemon"));
  try {
    showPokemon(await json(poke + encodeURIComponent(name)));
  } catch (e) {
    error(
      $("pokemon"),
      e.message === "Not found"
        ? "Pokémon not found."
        : "Something went wrong.",
    );
  }
};
let page = 0;
async function browse(target = 0) {
  $("prev").disabled = $("next").disabled = true;
  loading($("browse"));
  try {
    const list = await json(poke + "?limit=12&offset=" + target * 12);
    const items = await Promise.all(list.results.map((p) => json(p.url)));
    $("browse").replaceChildren();
    if (!items.length) node("p", "No Pokémon found.", $("browse"));
    items.forEach((p) => {
      const b = node("button", "", $("browse"), "mini");
      const img = node("img", "", b);
      img.src = artwork(p);
      img.alt = "";
      node("span", p.name, b);
      b.onclick = () => showPokemon(p);
    });
    page = target;
    $("page").textContent = "Page " + (page + 1);
    $("next").disabled = !list.next;
  } catch (e) {
    error($("browse"), "Could not load Pokémon.");
    node("button", "Retry", $("browse")).onclick = () => browse(target);
  }
  $("prev").disabled = page === 0;
}
$("prev").onclick = () => {
  if (page) browse(page - 1);
};
$("next").onclick = () => browse(page + 1);
function condition(c) {
  if (c === 0) return "☀ Clear";
  if (c <= 3) return "☁ Cloudy";
  if ([45, 48].includes(c)) return "Fog";
  if ([71, 73, 75, 77, 85, 86].includes(c)) return "❄ Snow";
  if (c >= 95) return "Thunderstorm";
  return "Rain";
}
$("weatherForm").onsubmit = async (e) => {
  e.preventDefault();
  const city = $("city").value.trim(),
    el = $("weather");
  if (!city) return error(el, "Enter a city.");
  loading(el);
  try {
    const geo = await json(
      "https://geocoding-api.open-meteo.com/v1/search?name=" +
        encodeURIComponent(city) +
        "&count=1",
    );
    if (!geo.results?.length) return error(el, "City not found.");
    const { name, country, latitude, longitude } = geo.results[0];
    const data = await json(
      "https://api.open-meteo.com/v1/forecast?latitude=" +
        latitude +
        "&longitude=" +
        longitude +
        "&current=temperature_2m,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min&forecast_days=5&timezone=auto",
    );
    const c = data.current,
      d = data.daily;
    el.replaceChildren();
    node("h3", name + ", " + country, el);
    node("h2", c.temperature_2m + " °C", el);
    node(
      "p",
      condition(c.weather_code) + " · Wind " + c.wind_speed_10m + " km/h",
      el,
    );
    const days = node("div", "", el, "days");
    d.time.forEach((date, i) => {
      const card = node("div", "", days, "day");
      node(
        "b",
        new Date(date + "T12:00:00").toLocaleDateString("en", {
          weekday: "short",
        }),
        card,
      );
      node(
        "p",
        d.temperature_2m_max[i] + "° / " + d.temperature_2m_min[i] + "°",
        card,
      );
    });
  } catch (e) {
    error(
      el,
      !navigator.onLine
        ? "No internet connection."
        : "Weather service unavailable.",
    );
  }
};
browse();
