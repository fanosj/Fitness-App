import { render } from 'preact';
import './fonts.css';
import './style.css';
import { App } from './App';

/**Az egész app renderelése */
render(<App />, document.getElementById('app')!);
