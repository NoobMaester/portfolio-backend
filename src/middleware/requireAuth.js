import passport from "../config/passport.js";

const requireAuth = (req, res, next) => {
	passport.authenticate("jwt", {session: false}, (err, user) => {
		if (err) return next(err);
		
		if(!user){
			return res.status(401).json({
				success: false,
				message: "authentication required"
			});
		}
		req.user = user;
		next();

	}) (req, res, next);
}

export default requireAuth;