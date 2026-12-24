export default {
  async fetch(request, env) {
    const headers = {
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "no-store"
    };
    const url = new URL(request.url);

    if (url.pathname !== "/matches") {
      return Response.json({ status: "API Footy Predict en ligne" }, { headers });
    }

    const date = new Date().toISOString().slice(0, 10);
    const api = `https://v3.football.api-sports.io/fixtures?date=${date}&timezone=Africa/Abidjan`;
    const res = await fetch(api, {
      headers: { "x-apisports-key": env.API_FOOTBALL_KEY }
    });
    const data = await res.json();

    if (res.ok && Object.keys(data.errors || {}).length === 0) {
      headers["Cache-Control"] = "public, max-age=900";
    }

    return Response.json(data, { status: res.status, headers });
  }
};
