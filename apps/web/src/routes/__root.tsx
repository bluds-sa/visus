import * as React from 'react'
import { Outlet, Link, createRootRoute } from '@tanstack/react-router'
import { AppBar, Toolbar, Button, Container, Typography } from '@mui/material'

const Root = () => (
  <>
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flex: 1 }}>Visus</Typography>
        <Button color="inherit" component={Link} to="/">Home</Button>
        <Button color="inherit" component={Link} to="/about">Sobre</Button>
      </Toolbar>
    </AppBar>
    <Container sx={{ py: 3 }}>
      <Outlet />
    </Container>
  </>
)

export const Route = createRootRoute({ component: Root })
