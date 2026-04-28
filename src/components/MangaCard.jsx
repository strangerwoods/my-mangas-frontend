export function MangaCard({ manga, onViewMore }) {
	return (
		<div className="col-md-6 col-lg-4">
			<div
				className="card border-0 h-100"
				style={{ boxShadow: "0 4px 6px rgba(0,0,0,0.1)" }}
			>
				<div
					style={{
						backgroundColor: "#d3d3d3",
						minHeight: "200px",
						overflow: "hidden",
					}}
				>
					{manga.cover_image ? (
						<img
							src={`http://127.0.0.1:8000/storage/${manga.cover_image}`}
							alt={manga.title}
							style={{
								width: "100%",
								height: "100%",
								objectFit: "cover",
							}}
							onError={(e) => {
								e.target.style.display = "none";
							}}
						/>
					) : null}
					{!manga.cover_image ? (
						<div
							className="p-4 text-center d-flex align-items-center justify-content-center"
							style={{
								height: "100%",
							}}
						>
							<div className="display-5">Cover Image</div>
						</div>
					) : null}
				</div>
				<div className="card-body">
					<h5 className="card-title fw-bold text-dark">
						{manga.title}
					</h5>
					<p className="card-text text-muted mb-2">
						<small>
							by{" "}
							{typeof manga.author === "object"
								? manga.author.name
								: manga.author}
						</small>
					</p>
					{manga.genres && manga.genres.length > 0 && (
						<p className="card-text text-muted mb-2">
							<small>
								<strong>Genres:</strong> {manga.genres.map((g) => g.name).join(", ")}
							</small>
						</p>
					)}
					{manga.year && (
						<p className="card-text text-muted mb-3">
							<small>Started: {manga.year}</small>
						</p>
					)}
					<div className="d-flex justify-content-between align-items-center">
						<span
							className="badge"
							style={{
								backgroundColor:
									manga.status === "Ongoing"
										? "#666666"
										: "#999999",
								color: "#ffffff",
							}}
						>
							{manga.status}
						</span>
						<button
							className="btn btn-sm btn-outline-dark"
							onClick={() => onViewMore(manga.id)}
						>
							View More
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}
