const State = require('../models/stateModel');
const AppError = require('../utils/appError');
const catchAsync = require('../utils/catchAsync');

exports.createState = catchAsync(async (req, res) => {
  const state = await State.create(req.body);

  res.status(201).json({
    status: 'success',
    state,
  });
});

exports.getState = catchAsync(async (req, res, next) => {
  const state = await State.findById(req.params.id);

  if (!state) return next(new AppError('No state found', 404));

  res.status(200).json({
    status: 'success',
    state,
  });
});

exports.updateState = catchAsync(async (req, res, next) => {
  const state = await State.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!state) return next(new AppError('no document found with that ID', 404));

  res.status(200).json({
    status: 'success',
    state,
  });
});

exports.deleteState = catchAsync(async (req, res, next) => {
  const state = await State.findByIdAndDelete(req.params.id);

  if (!state) return next(new AppError('no document found with that ID', 404));

  res.status(204).json({
    status: 'success',
    data: null,
  });
});
