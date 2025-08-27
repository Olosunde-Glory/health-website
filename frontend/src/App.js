import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import PostList from './components/PostList';
import Post from './components/Post';
import DiseaseList from './components/DiseaseList';
import DiseaseDetail from './components/DiseaseDetail';

function App() {
  return (
    <Router>
      <div>
        <nav>
          <ul style={{ display: 'flex', listStyle: 'none', padding: 0 }}>
            <li style={{ marginRight: '10px' }}>
              <Link to="/">Home (Blog)</Link>
            </li>
            <li>
              <Link to="/diseases">Disease Awareness</Link>
            </li>
          </ul>
        </nav>
        <hr />
        <h1>Health Website</h1>
        <Routes>
          <Route path="/" element={<PostList />} />
          <Route path="/posts/:id" element={<Post />} />
          <Route path="/diseases" element={<DiseaseList />} />
          <Route path="/diseases/:slug" element={<DiseaseDetail />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
