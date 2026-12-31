export async function onRequest(context) {
  const { request, env } = context;
  const headers = { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" };

  if (request.method === "GET") {
    const rows = await env.TOKENS.prepare(
      "SELECT category, token_number FROM tokens WHERE category IN ('new_case','motion')"
    ).all();
    const result = { new_case: 0, motion: 0 };
    for (const row of (rows.results || [])) result[row.category] = Number(row.token_number);
    return new Response(JSON.stringify(result), { headers });
  }

  if (request.method !== "POST") return new Response(JSON.stringify({error:"Method not allowed"}), {status:405,headers});

  let body;
  try { body = await request.json(); } catch { return new Response(JSON.stringify({error:"Invalid JSON"}), {status:400,headers}); }
  const category = body.category;
  if (!["new_case","motion"].includes(category)) return new Response(JSON.stringify({error:"Invalid category"}), {status:400,headers});

  const expected = category === "new_case" ? env.NEW_CASE_PIN : env.MOTION_PIN;
  if (!expected || String(body.pin || "") !== expected) {
    return new Response(JSON.stringify({error:"Incorrect operator PIN"}), {status:403,headers});
  }

  const number = Number(body.number);
  if (!Number.isInteger(number) || number < 0 || number > 9999) {
    return new Response(JSON.stringify({error:"Enter a whole number from 0 to 9999"}), {status:400,headers});
  }

  await env.TOKENS.prepare(
    "INSERT INTO tokens (category, token_number, updated_at) VALUES (?, ?, CURRENT_TIMESTAMP) ON CONFLICT(category) DO UPDATE SET token_number=excluded.token_number, updated_at=CURRENT_TIMESTAMP"
  ).bind(category, number).run();

  return new Response(JSON.stringify({success:true,category,number}), {headers});
}