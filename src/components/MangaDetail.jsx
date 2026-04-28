export function MangaDetail({ manga, loading, onBack }) {
	return (
		<main className="flex-grow-1 py-5">
			<div className="container">
				<button
					className="btn btn-outline-dark mb-4"
					onClick={onBack}
				>
					← Back to Catalog
				</button>

				{loading ? (
					<div className="text-center py-5">
						<div className="spinner-border" role="status">
							<span className="visually-hidden">Loading...</span>
						</div>
					</div>
				) : (
					<div>
						<div className="row">
							<div className="col-lg-4 mb-4">
								<div
									style={{
										backgroundColor: "#e9ecef",
										minHeight: "400px",
										display: "flex",
										alignItems: "center",
										justifyContent: "center",
										borderRadius: "10px",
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
									) : (
										<div className="display-1">Cover Image</div>
									)}
								</div>
							</div>
							<div className="col-lg-8">
								<h1 className="fw-bold mb-4" style={{ color: "#1a1a1a" }}>
									{manga.title}
								</h1>
								<div
									className="card border-0 mb-4"
									style={{ boxShadow: "0 2px 4px rgba(0,0,0,0.1)" }}
								>
									<div className="card-body">
										<h5 className="card-title fw-bold mb-3">Information</h5>
										<p>
											<strong>Author:</strong>{" "}
											{typeof manga.author === "object"
												? manga.author.name
												: manga.author}
										</p>
										{manga.genres &&
											manga.genres.length > 0 && (
												<p>
													<strong>Genres:</strong>{" "}
													{manga.genres
														.map((g) => g.name)
														.join(", ")}
												</p>
											)}
										{manga.publisher && (
											<p>
												<strong>Publisher:</strong>{" "}
												{typeof manga.publisher === "object"
													? manga.publisher.name
													: manga.publisher}
											</p>
										)}
										{manga.volumes && (
											<p>
												<strong>Volumes:</strong> {manga.volumes}
											</p>
										)}
										{manga.year && (
											<p>
												<strong>Year Started:</strong> {manga.year}
											</p>
										)}
										{manga.status && (
											<p>
												<strong>Status:</strong>{" "}
												<span
													className="badge"
													style={{
														backgroundColor:
															manga.status === "Ongoing" ||
															manga.status === "ongoing"
																? "#666666"
																: "#999999",
														color: "#ffffff",
													}}
												>
													{manga.status.charAt(0).toUpperCase() +
														manga.status.slice(1)}
												</span>
											</p>
										)}
									</div>
								</div>
							</div>
						</div>
						{manga.description && (
							<div className="row mt-4">
								<div className="col-12">
									<div
										className="card border-0"
										style={{ boxShadow: "0 2px 4px rgba(0,0,0,0.1)" }}
									>
										<div className="card-body">
											<h5 className="card-title fw-bold mb-3">
												Description
											</h5>
											<p className="text-muted" style={{ lineHeight: "1.6" }}>
												{manga.description}
											</p>
										</div>
									</div>
								</div>
							</div>
						)}
					</div>
				)}
			</div>
		</main>
	);
}
