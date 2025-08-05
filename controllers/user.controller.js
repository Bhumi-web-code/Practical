const User = require('../models/user');

exports.createUser = async (req, res) => {
  try {
    const { username, password, group } = req.body;

    const existing = await User.findOne({ username });
    if (existing){
        return res.status(400).json({ message: 'Username already exists' });
    }
    const user = new User({
      username,
      password,
      group,
      tenantId: req.user.tenantId,
    });

    await user.save();
    res.status(201).json({ message: 'User created', user });
  } catch (err) {
    res.status(500).json({ message: "Internal server error",err });
  }
};
