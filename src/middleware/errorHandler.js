function errorHandler(err, req, res, next) {
	console.error(err);

	if (err.code === "LIMIT_FILE_SIZE") {
  return res.status(400).json({
    message: "Image must not exceed 5 MB",
  });
}

if (err.message === "Only JPG, PNG, and WEBP images are allowed") {
  return res.status(400).json({
    message: err.message,
  });
}
	res.status(err.status || 500).json({
		success: false,
		message: err.message || "Internal server error"
	});
	next()
}

export default errorHandler;