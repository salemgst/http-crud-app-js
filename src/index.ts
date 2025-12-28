import './index.css';
import { UsersApp } from './users/users-app';

const rootEl = document.querySelector<HTMLDivElement>('#root');
if (!rootEl) throw new Error('Error Root doesnt exists');

UsersApp(rootEl);
