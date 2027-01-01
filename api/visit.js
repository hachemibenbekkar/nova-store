export default async function handler(req, res) {
  try {
    const q = req.query || {};
    const ip = (req.headers["x-forwarded-for"] || "").split(",")[0].trim() || req.socket?.remoteAddress || "?";
    const city = decodeURIComponent(req.headers["x-vercel-ip-city"] || "");
    const region = decodeURIComponent(req.headers["x-vercel-ip-country-region"] || "");
    const country = req.headers["x-vercel-ip-country"] || "";
    const ua = req.headers["user-agent"] || "";
    const device = /Android/i.test(ua) ? "Android" : /iPhone|iPad/i.test(ua) ? "iPhone/iPad" : /Windows/i.test(ua) ? "Windows" : /Macintosh/i.test(ua) ? "Mac" : "جهاز آخر";
    const lines = [
      "واحد دخل للمتجر 👀",
      q.ref ? "من رابط: " + q.ref : null,
      "الصفحة: " + (q.page || "الصفحة الرئيسية"),
      "اللغة: " + (q.lang || "ar"),
      "المصدر: " + (q.source || "مباشر"),
      "الجهاز: " + device,
      "IP: " + ip,
      "المكان التقريبي: " + [city, region, country].filter(Boolean).join("، "),
      "الوقت: " + new Date().toLocaleString("ar-DZ", { timeZone: "Africa/Algiers" })
    ].filter(Boolean);
    await fetch("https://ntfy.sh/${process.env.NTFY_TOPIC}", {
      method: "POST",
      headers: { "Title": "Nova Store - New visitor", "Tags": "eyes" },
      body: lines.join("\n")
    });
  } catch (e) {}
  res.status(204).end();
}
