import { createRoot } from 'react-dom/client';
import './styles/index.scss';
import './styles/decorum.scss';
import './demo/demo.css';
import DemoApp from './demo/DemoApp.jsx';
import { startBackend } from './demo/backend.js';

// demo/index.html#client opens straight into the client's side.
startBackend().then(async () => {
  let start = '/admin';
  if (window.location.hash === '#client') {
    const data = await fetch('/api/admin/engagements/1').then((r) => r.json());
    start = `/review/${(data.engagement || data).review_token}`;
  }
  createRoot(document.getElementById('root')).render(<DemoApp start={start} />);
});
