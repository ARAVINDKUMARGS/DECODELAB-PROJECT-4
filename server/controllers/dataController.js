const DataItem = require('../models/DataItem');

const getData = async (req, res, next) => {
  try {
    const items = await DataItem.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    next(error);
  }
};

const createData = async (req, res, next) => {
  try {
    const { title, description, status } = req.body;

    if (!title) {
      res.status(400);
      throw new Error('Title is required');
    }

    const item = await DataItem.create({
      title,
      description,
      status,
      user: req.user.id
    });

    res.status(201).json(item);
  } catch (error) {
    next(error);
  }
};

const updateData = async (req, res, next) => {
  try {
    const item = await DataItem.findOne({ _id: req.params.id, user: req.user.id });

    if (!item) {
      res.status(404);
      throw new Error('Data item not found');
    }

    item.title = req.body.title ?? item.title;
    item.description = req.body.description ?? item.description;
    item.status = req.body.status ?? item.status;

    const updatedItem = await item.save();
    res.json(updatedItem);
  } catch (error) {
    next(error);
  }
};

const deleteData = async (req, res, next) => {
  try {
    const item = await DataItem.findOneAndDelete({ _id: req.params.id, user: req.user.id });

    if (!item) {
      res.status(404);
      throw new Error('Data item not found');
    }

    res.json({ message: 'Data item deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getData,
  createData,
  updateData,
  deleteData
};
