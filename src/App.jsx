import React from 'react'
import { RouterProvider } from 'react-router'
import { Router } from './app.routes'
import './features/shared/globle.scss'
import { AuthProvider } from './features/auth/auth.context'
// import FaceExpression from './features/Expression/component/faceExpression'
// import { router } from '../../Backend/src/app'

const App = () => {
  return (
    <AuthProvider>
      <RouterProvider router={Router} />
    </AuthProvider>
  )
}

export default App
