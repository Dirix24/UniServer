const v = require('../utils/validation');
const { VALID_ROLES } = require('../config/roles');
const role = value => VALID_ROLES.includes(value);
const users = require('../services/user.service');
const audit = (req, action, meta) => ({ actor: req.user.username, action, meta });

async function list(req,res){ res.json({ok:true, data: users.list()}); }
async function create(req,res){
  const user = users.create(v.fields(req.body, { username: v.username, password: v.password, role }, ['username', 'password', 'role']), audit(req, 'users.create'));
  res.status(201).json({ok:true, data:user});
}
async function setRole(req,res){
  const fields = v.fields(req.body, { role }, ['role']);
  const user = users.setRole(req.params.id, fields.role, audit(req, 'users.setRole', fields));
  if(!user) return res.status(404).json({ok:false,error:'Usuario no encontrado'});
  res.json({ok:true, data:user});
}
async function setActive(req,res){
  const fields = v.fields(req.body, { active: v.boolean }, ['active']);
  const user = users.setActive(req.params.id, fields.active, audit(req, 'users.setActive', fields));
  if(!user) return res.status(404).json({ok:false,error:'Usuario no encontrado'});
  res.json({ok:true, data:user});
}
module.exports = { list, create, setRole, setActive };
