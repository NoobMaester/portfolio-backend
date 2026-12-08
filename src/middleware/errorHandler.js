function errorHandler(err, req, res, next) {
	
	if (err.code === "P2002") {
		return res.status(409).json({
			success: false,
			message: "An account with this email already exists"
		});
	}

	console.error(err);

	res.status(err.status || 500).json({
		success: false,
		message: err.message || "Internal server error"
	});
	next()
}

export default errorHandler;