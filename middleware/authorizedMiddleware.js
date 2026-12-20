export const authorizedRole = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }
    if (!allowedRoles.includes(req.user.role)) {
      console.log("Logged-in user:", req.user);
      console.log("User role:", req.user?.role);
      console.log("Allowed roles:", allowedRoles);
      return res.status(403).json({
        success: false,
        message: "You are not allowed to perform this action",
      });
    }
    next();
  };
};
