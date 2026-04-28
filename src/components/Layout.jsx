export function Navigation() {
	return (
		<nav
			className="navbar navbar-dark"
			style={{ backgroundColor: "#1a1a1a" }}
		>
			<div className="container-fluid">
				<span className="navbar-brand mb-0 h1">My Mangas</span>
				<div className="d-flex gap-3">
					<a href="#" className="text-light text-decoration-none">
						Browse
					</a>
					<a href="#" className="text-light text-decoration-none">
						Trending
					</a>
					<a href="#" className="text-light text-decoration-none">
						My List
					</a>
				</div>
			</div>
		</nav>
	);
}

export function Footer() {
	return (
		<footer
			style={{ backgroundColor: "#1a1a1a", color: "#ffffff" }}
			className="py-4 mt-5"
		>
			<div className="container">
				<div className="row">
					<div className="col-md-4 mb-3">
						<h6 className="fw-bold">My Mangas</h6>
						<p className="small">Your gateway to manga stories</p>
					</div>
					<div className="col-md-4 mb-3">
						<h6 className="fw-bold">Quick Links</h6>
						<ul className="list-unstyled small">
							<li>
								<a href="#" className="text-light text-decoration-none">
									Browse Manga
								</a>
							</li>
							<li>
								<a href="#" className="text-light text-decoration-none">
									Recommendations
								</a>
							</li>
							<li>
								<a href="#" className="text-light text-decoration-none">
									Community
								</a>
							</li>
						</ul>
					</div>
					<div className="col-md-4 mb-3">
						<h6 className="fw-bold">Support</h6>
						<ul className="list-unstyled small">
							<li>
								<a href="#" className="text-light text-decoration-none">
									Contact Us
								</a>
							</li>
							<li>
								<a href="#" className="text-light text-decoration-none">
									Report Issue
								</a>
							</li>
							<li>
								<a href="#" className="text-light text-decoration-none">
									About
								</a>
							</li>
						</ul>
					</div>
				</div>
				<hr style={{ borderColor: "#444444" }} />
				<div className="text-center small" style={{ color: "#999999" }}>
					<p>&copy; 2026. All rights reserved.</p>
				</div>
			</div>
		</footer>
	);
}


