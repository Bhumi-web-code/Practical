const User = require('../models/user');
const jwt = require('jsonwebtoken');

exports.login = async (req, res) => {
  const { username, password } = req.body;

  const user = await User.findOne({ username });
  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const token = jwt.sign(
    {
      userId: user._id,
      tenantId: user.tenantId,
      group: user.group,
    },
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
  );

  res.status(200).json({message:"user logged in successfully ", token });
};
