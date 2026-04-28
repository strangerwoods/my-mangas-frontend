import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import { useState, useEffect } from "react";
import { Navigation, Footer } from "./components/Layout";
import MangaList from "./components/MangaList";
import { MangaDetail } from "./components/MangaDetail";
import {
	fetchMangas as fetchMangasApi,
	fetchMangaDetail as fetchMangaDetailApi,
} from "./api/mangaService";

function App() {
	const [mangas, setMangas] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const [selectedManga, setSelectedManga] = useState(null);
	const [detailLoading, setDetailLoading] = useState(false);
	const [currentView, setCurrentView] = useState("list"); // "list" or "detail"

	useEffect(() => {
		const loadMangas = async () => {
			try {
				setLoading(true);
				const data = await fetchMangasApi();
				setMangas(data);
				setError(null);
			} catch (err) {
				setError(err.message);
				setMangas([]);
			} finally {
				setLoading(false);
			}
		};

		loadMangas();
	}, []);

	const handleViewManga = async (mangaId) => {
		try {
			setDetailLoading(true);
			const data = await fetchMangaDetailApi(mangaId);
			setSelectedManga(data);
			setCurrentView("detail");
		} catch (err) {
			console.error("Error fetching manga detail:", err);
		} finally {
			setDetailLoading(false);
		}
	};

	const handleBackToList = () => {
		setSelectedManga(null);
		setCurrentView("list");
	};

	return (
		<div
			className="d-flex flex-column min-vh-100"
			style={{ backgroundColor: "#f5f5f5" }}
		>
			<Navigation />

			{currentView === "list" && (
				<>
					<MangaList
						mangas={mangas}
						loading={loading}
						error={error}
						onViewMore={handleViewManga}
					/>
					<Footer />
				</>
			)}

			{currentView === "detail" && selectedManga && (
				<>
					<MangaDetail
						manga={selectedManga}
						loading={detailLoading}
						onBack={handleBackToList}
					/>
					<Footer />
				</>
			)}
		</div>
	);
}

export default App;
