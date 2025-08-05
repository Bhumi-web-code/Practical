const Tenant = require('../models/tenant');
const User = require('../models/user');
const shortid = require('shortid');

exports.registerTenant = async (req, res) => {
  try {
    const { name, adminUsername, adminPassword } = req.body;
    const tenantId = shortid.generate();

    const existing = await Tenant.findOne({ name });
    if (existing){
        return res.status(400).json({ message: 'Tenant already exists' });
    }

    const tenant = new Tenant({ name, tenantId });
    await tenant.save();

    const user = new User({
      username: adminUsername,
      password: adminPassword,
      group: 'Admin',
      tenantId,
    });

    await user.save();

    res.status(201).json({ message: 'Tenant and admin created', tenant, user });
  } catch (err) {
    res.status(500).json({ message: "Internal server error",err });
  }
};
