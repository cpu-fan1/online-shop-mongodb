import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import Shop from './shop.jsx';
import { Logo } from './components/header/components/index.js';

createRoot(document.getElementById('root')).render(
	<StrictMode>
		<Shop />
	</StrictMode>,
);
