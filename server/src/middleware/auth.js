const jwt = require('jsonwebtoken');

module.exports = function(req,res,next){
  const header = req.headers.authorization;
  if (!header) return res.status(401).json({error:'Missing token'});
  const token = header.split(' ')[1];
  try {
    const data = jwt.verify(token, process.env.JWT_SECRET || 'dev_jwt_secret_change_me');
    req.user = data;
    next();
  } catch(e){
    res.status(401).json({error:'Invalid token'});
  }
}
