import { createFileRoute } from '@tanstack/react-router'
import { Typography } from '@mui/material'

function About() {
  return <Typography>Sobre o projeto Visus.</Typography>
}

export const Route = createFileRoute('/about')({
  component: About,
})
