import { RouterProvider } from 'react-router-dom';
import { router } from './app/routes';

/**
 * Master Enterprise Application Shell
 * Connects the declarative createBrowserRouter route tree with the root DOM.
 */
export default function App() {
  return <RouterProvider router={router} />;
}