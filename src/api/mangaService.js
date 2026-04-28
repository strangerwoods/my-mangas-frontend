import axios from "axios";

const API_BASE_URL = "http://127.0.0.1:8000/api";

export async function fetchMangas() {
	try {
		const response = await axios.get(`${API_BASE_URL}/mangas/`);
		return response.data;
	} catch (error) {
		console.error("Error fetching mangas:", error);
		throw new Error("Failed to fetch mangas. Please try again later.");
	}
}

export async function fetchMangaDetail(mangaId) {
	try {
		const response = await axios.get(`${API_BASE_URL}/mangas/${mangaId}`);
		return response.data;
	} catch (error) {
		console.error("Error fetching manga detail:", error);
		throw new Error(
			"Failed to fetch manga details. Please try again later."
		);
	}
}
