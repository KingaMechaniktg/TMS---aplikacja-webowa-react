export default async function handler(req, res) {
    if (req.method !== "GET") {
        return res.status(405).json({
            error: "Niedozwolona metoda"
        });
    }

    try {
        const odpowiedz = await fetch(
            "https://api.unsplash.com/search/photos?query=outfit%20inspiration%20women%20classic%20europe&per_page=30&orientation=portrait",
            {
                headers: {
                    Authorization: `Client-ID ${process.env.UNSPLASH_ACCESS_KEY}`
                }
            }
        );

        const dane = await odpowiedz.json();

        if (odpowiedz.ok) {
            res.setHeader("Cache-Control", "s-maxage=300");
        }

        return res.status(odpowiedz.status).json(dane);

    } catch {
        return res.status(500).json({
            error: "Nie udało się pobrać inspiracji"
        });
    }
}