import express from "express";
import ytdlp from "yt-dlp-exec";

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/api/search", async (req, res) => {
  const { q } = req.query;
  if(!q) return res.status(400).json({ error: "Digite o nome da música" });

  try {
    const info = await ytdlp(`ytsearch1:${q}`, {
      dumpSingleJson: true,
      skipDownload: true
    });

    if(!info || !info.entries || info.entries.length === 0)
      return res.json({ error: "Nenhum resultado encontrado" });

    const first = info.entries[0];

    res.json({
      videoId: first.id,
      title: first.title,
      url: first.webpage_url,
      audioUrl: first.url
    });

  } catch(e) {
    console.error(e);
    res.status(500).json({ error: "Erro ao buscar no YouTube" });
  }
});

app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
