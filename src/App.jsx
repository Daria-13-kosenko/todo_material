import React, { useState } from 'react'
import {
  AppBar,
  Toolbar,
  Typography,
  TextField,
  Button,
  Container,
  Box,
  Paper,
  List,
  ListItem,
  ListItemText,
  Checkbox,
} from '@mui/material'

export default function App() {
  const [task, setTask] = useState('')
  const [tasks, setTasks] = useState([])

  const addTask = () => {
    const trimmed = task.trim()
    if (!trimmed) return

    const newTask = {
      id: Date.now(),
      text: trimmed,
      completed: false,
    }

    setTasks((prev) => [newTask, ...prev])
    setTask('')
  }

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    )
  }

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') addTask()
  }

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6">To-Do List Material UI</Typography>
        </Toolbar>
      </AppBar>

      <Container>
        <Box sx={{ mt: 4 }}>
          <Paper elevation={3}>
            <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
              <TextField
                variant="outlined"
                fullWidth
                placeholder="Введите задачу..."
                value={task}
                onChange={(e) => setTask(e.target.value)}
                onKeyDown={handleKeyDown}
              />
              <Button variant="contained" onClick={addTask}>
                Добавить
              </Button>
            </Box>

            <List>
              {tasks.map((t) => (
                <ListItem
                  key={t.id}
                  divider
                  secondaryAction={
                    <Button
                      variant="outlined"
                      color="error"
                      onClick={() => deleteTask(t.id)}
                    >
                      Удалить
                    </Button>
                  }
                >
                  <Checkbox
                    edge="start"
                    checked={t.completed}
                    onClick={() => toggleTask(t.id)}
                  />
                  <ListItemText primary={t.text} />
                </ListItem>
              ))}
            </List>

            {tasks.length === 0 && (
              <Typography variant="body2">Пока задач нет.</Typography>
            )}
          </Paper>
        </Box>
      </Container>
    </>
  )
}
