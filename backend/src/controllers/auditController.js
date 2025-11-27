const { AuditLog } = require('../models');

exports.getLogs = async (req, res) => {
  try {
    const { page = 1, limit = 10, user_id } = req.query;
    const offset = (page - 1) * limit;

    const where = {};
    if (user_id) where.user_id = user_id;

    const logs = await AuditLog.findAndCountAll({
      where,
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['timestamp', 'DESC']]
    });

    res.json({
      total: logs.count,
      pages: Math.ceil(logs.count / limit),
      data: logs.rows
    });
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
