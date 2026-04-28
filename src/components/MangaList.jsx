import { MangaCard } from "./MangaCard";

export function MangaList({ mangas, loading, error, onViewMore }) {
	return (
		<main className="flex-grow-1 py-5">
			<div className="container">
				<h2 className="mb-4 fw-bold" style={{ color: "#1a1a1a" }}>
					Manga Catalog
				</h2>

				{loading && (
					<div className="text-center py-5">
						<div
							className="spinner-border"
							style={{ color: "#1a1a1a" }}
							role="status"
						>
							<span className="visually-hidden">Loading...</span>
						</div>
						<p className="mt-3 text-muted">Loading mangas...</p>
					</div>
				)}

				{error && (
					<div className="alert alert-danger" role="alert">
						<strong>Error:</strong> {error}
					</div>
				)}

				{!loading && !error && mangas.length === 0 && (
					<div className="alert alert-info" role="alert">
						No mangas found.
					</div>
				)}

				<div className="row g-4">
					{mangas.map((manga) => (
						<MangaCard
							key={manga.id}
							manga={manga}
							onViewMore={onViewMore}
						/>
					))}
				</div>
			</div>
		</main>
	);
}

export default MangaList;
