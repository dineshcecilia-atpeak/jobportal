
import MainAppRoutes from './routes/MainAppRoutes'
import { Toaster } from "react-hot-toast";

function App() {

  return (
    <>
      <Toaster position="top-right" />

      <MainAppRoutes />
    </>
  )
}

export default App
