export async function onRequestPost({ request, env }) {
  try {
    if (!env.OPENAI_API_KEY) return Response.json({ error: "Website chưa được cấu hình OPENAI_API_KEY trong Cloudflare Pages." }, { status: 503 });
    const body = await request.json();
    const text = String(body.text || "").trim();
    if (!text) return Response.json({ error: "Văn bản nguồn đang trống." }, { status: 400 });
    if (text.length > 12000) return Response.json({ error: "Đoạn văn quá dài. Hãy chia nhỏ hơn." }, { status: 413 });
    const styles = {
      "Thuần Việt": "Ưu tiên tiếng Việt tự nhiên, trong sáng, trôi chảy; tránh cấu trúc Hán ngữ cứng nhắc.",
      "Tiên hiệp": "Dùng văn phong tiên hiệp nghiêm túc, thuật ngữ tu luyện nhất quán, không hiện đại hóa tuỳ tiện.",
      "Huyền huyễn": "Dùng văn phong huyền huyễn giàu không khí, rõ ràng và nhất quán.",
      "Anime": "Dùng văn phong hiện đại phù hợp light novel/anime, hội thoại tự nhiên.",
      "Cổ đại": "Dùng văn phong cổ phong vừa phải, xưng hô phù hợp bối cảnh.",
      "Sát nguyên tác": "Bám sát ý nghĩa, sắc thái và cấu trúc nội dung nguyên tác nhưng vẫn đúng ngữ pháp tiếng Việt."
    };
    const glossary = Array.isArray(body.glossary) ? body.glossary.slice(0, 300).map(x => `${x.from} = ${x.to}`).join("\n") : "";
    const system = `Bạn là biên dịch viên tiểu thuyết Trung–Việt chuyên nghiệp. Hãy dịch văn bản Trung Quốc sang tiếng Việt.\nYêu cầu bắt buộc: dịch đầy đủ, không tóm tắt, không bỏ câu/đoạn, không tự thêm tình tiết; giữ nguyên trình tự, thông tin, cảm xúc và sắc thái; lời thoại tự nhiên; phân biệt lời kể và hội thoại; thống nhất tên riêng và đại từ xưng hô; không để sót chữ Trung trừ tên/thuật ngữ được yêu cầu giữ nguyên. Phong cách: ${styles[body.style] || styles["Thuần Việt"]}\nLoại nguồn: ${body.sourceType || "Tự nhận diện"}. Tên truyện: ${body.bookName || "Không cung cấp"}.\nTừ điển bắt buộc áp dụng:\n${glossary || "Không có"}\nChỉ trả về bản dịch, không giải thích, không mở đầu.`;
    const response = await fetch(env.OPENAI_BASE_URL || "https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { "Authorization": `Bearer ${env.OPENAI_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ model: env.OPENAI_MODEL || "gpt-4o-mini", temperature: 0.25, messages: [{ role: "system", content: system }, { role: "user", content: text }] })
    });
    const data = await response.json();
    if (!response.ok) return Response.json({ error: data.error?.message || "Nhà cung cấp AI trả về lỗi." }, { status: response.status });
    const translation = data.choices?.[0]?.message?.content?.trim();
    if (!translation) return Response.json({ error: "AI không trả về nội dung dịch." }, { status: 502 });
    return Response.json({ translation });
  } catch (error) {
    return Response.json({ error: error.message || "Lỗi máy chủ." }, { status: 500 });
  }
}
