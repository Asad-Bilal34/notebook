const jwt = require("jsonwebtoken");
const jwt_secret = "asadisagood$boy";

const userfetch = (req, res, next) => {
  var token = req.header("auth-token");
  if (!token) {
    return res.status(401).send({ error: "for athuntication use valid token" });
  }
  try {
    const data = jwt.verify(token, jwt_secret);
    req.user = data.user;
    next();
    
  } catch (error) {
    return res.status(401).send({ error: "for athuntication use valid token" });
  }
};

module.exports = userfetch;
