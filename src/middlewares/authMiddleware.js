const { verifyJwt } = require("../utils/auth");

function verifyToken(req, res, next) {
  const authorization = req.get("authorization") ?? "";
  const tokenMatch = authorization.match(/^Bearer\s+(.+)$/i);

  if (!tokenMatch) {
    return res.status(401).json({ error: "Token autentikasi diperlukan" });
  }

  try {
    req.user = verifyJwt(tokenMatch[1]);
    return next();
  } catch {
    return res.status(401).json({ error: "Token tidak valid atau sudah kedaluwarsa" });
  }
}

module.exports = verifyToken;
module.exports.verifyToken = verifyToken;
