const asyncHandler = require("express-async-handler")
const Task = require("../models/Task")

const createTask = asyncHandler(async (req, res) => {
  const { title, description, dueDate } = req.body

  if (!title || !dueDate) {
    return res.status(400).json({message: "Title and due date are required"})
  }

  const task = await Task.create({
    title,
    description,
    dueDate,
    owner: req.user.userId
  })

  res.status(201).json({
    message: "Task created successfully",
    task
  })
})

const getTasks = asyncHandler(async (req, res) => {
  const { search, status } = req.query

  const filter = {owner: req.user.userId}

  if (search) {
    filter.title = {
      $regex: search,
      $options: "i"
    }
  }

  if (status) {
    filter.status = status
  }

  const tasks = await Task.find(filter).sort({
    createdAt: -1
  })

  res.status(200).json({
    count: tasks.length,
    tasks
  })
})

const getTask = asyncHandler(async (req, res) => {
  const task = await Task.findOne({
    _id: req.params.id,
    owner: req.user.userId
  })

  if (!task) {
    return res.status(404).json({
      message: "Task not found"
    })
  }

  res.status(200).json({
    task
  })
})

const updateTask = asyncHandler(async (req, res) => {
  const { title, description, status, dueDate } = req.body

  const task = await Task.findOne({
    _id: req.params.id,
    owner: req.user.userId
  })

  if (!task) {
    return res.status(404).json({
      message: "Task not found"
    })
  }

  task.title = title ?? task.title
  task.description = description ?? task.description
  task.status = status ?? task.status
  task.dueDate = dueDate ?? task.dueDate

  await task.save()

  res.status(200).json({
    message: "Task updated successfully",
    task
  })
})

const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findOne({
    _id: req.params.id,
    owner: req.user.userId
  })

  if (!task) {
    return res.status(404).json({
      message: "Task not found"
    })
  }

  await Task.deleteOne({
    _id: req.params.id
  })

  res.status(200).json({
    message: "Task deleted successfully"
  })
})

const completeTask = asyncHandler(async (req, res) => {
  const task = await Task.findOne({
    _id: req.params.id,
    owner: req.user.userId
  })

  if (!task) {
    return res.status(404).json({
      message: "Task not found"
    })
  }

  task.status = "Completed"

  await task.save()

  res.status(200).json({
    message: "Task marked as completed",
    task
  })
})

module.exports = {
  createTask,
  getTasks,
  getTask,
  updateTask,
  deleteTask,
  completeTask
}