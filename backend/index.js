const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const port = 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// --- In-memory Data Stores ---

// Blog posts
let posts = [
  { id: 1, title: 'Welcome to the Health Blog!', content: 'This is the first post.' },
  { id: 2, title: 'Benefits of a Healthy Diet', content: 'A healthy diet is crucial for a good life.' }
];
let nextPostId = 3;

// Users
// IMPORTANT: In a real application, NEVER store passwords in plain text.
let users = [];
let nextUserId = 1;

// Diseases
const diseases = [
  {
    id: 1,
    slug: 'diabetes',
    name: 'Diabetes',
    description: 'Diabetes is a chronic disease that occurs either when the pancreas does not produce enough insulin or when the body cannot effectively use the insulin it produces.',
    symptoms: ['Frequent urination', 'Increased thirst', 'Unexplained weight loss'],
    prevention: ['Maintain a healthy weight', 'Eat a balanced diet', 'Exercise regularly'],
    treatment: ['Insulin therapy', 'Oral medications', 'Lifestyle changes']
  },
  {
    id: 2,
    slug: 'hypertension',
    name: 'Hypertension (High Blood Pressure)',
    description: 'Hypertension is a condition in which the force of the blood against the artery walls is too high.',
    symptoms: ['Often has no symptoms', 'Headaches', 'Shortness of breath', 'Nosebleeds'],
    prevention: ['Reduce salt intake', 'Regular physical activity', 'Limit alcohol'],
    treatment: ['Medications (e.g., ACE inhibitors)', 'Dietary changes']
  }
];

// --- Endpoints ---

// Keep the hello endpoint for testing
app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello from the backend!' });
});

// --- Auth API Endpoints ---

// Register a new user
app.post('/api/auth/register', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required' });
  }
  if (users.find(u => u.username === username)) {
    return res.status(400).json({ message: 'Username already exists' });
  }
  const newUser = { id: nextUserId++, username, password };
  users.push(newUser);
  res.status(201).json({ id: newUser.id, username: newUser.username });
});

// Login a user
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);
  if (user) {
    res.json({ message: 'Login successful', user: { id: user.id, username: user.username } });
  } else {
    res.status(401).json({ message: 'Invalid credentials' });
  }
});

// --- Disease Awareness API Endpoints ---

// GET all diseases (summary)
app.get('/api/diseases', (req, res) => {
  const diseaseSummaries = diseases.map(d => ({ id: d.id, slug: d.slug, name: d.name }));
  res.json(diseaseSummaries);
});

// GET a single disease by slug
app.get('/api/diseases/:slug', (req, res) => {
  const { slug } = req.params;
  const disease = diseases.find(d => d.slug === slug);
  if (disease) {
    res.json(disease);
  } else {
    res.status(404).json({ message: 'Disease not found' });
  }
});


// --- Blog API Endpoints ---

// GET all posts
app.get('/api/posts', (req, res) => {
  res.json(posts);
});

// GET a single post by ID
app.get('/api/posts/:id', (req, res) => {
  const postId = parseInt(req.params.id, 10);
  const post = posts.find(p => p.id === postId);
  if (post) {
    res.json(post);
  } else {
    res.status(404).json({ message: 'Post not found' });
  }
});

// POST a new post
app.post('/api/posts', (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) {
    return res.status(400).json({ message: 'Title and content are required' });
  }
  const newPost = { id: nextPostId++, title, content };
  posts.push(newPost);
  res.status(201).json(newPost);
});

// PUT (update) a post by ID
app.put('/api/posts/:id', (req, res) => {
  const postId = parseInt(req.params.id, 10);
  const { title, content } = req.body;
  const postIndex = posts.findIndex(p => p.id === postId);

  if (postIndex !== -1) {
    const updatedPost = { ...posts[postIndex], title, content };
    posts[postIndex] = updatedPost;
    res.json(updatedPost);
  } else {
    res.status(404).json({ message: 'Post not found' });
  }
});

// DELETE a post by ID
app.delete('/api/posts/:id', (req, res) => {
  const postId = parseInt(req.params.id, 10);
  const postIndex = posts.findIndex(p => p.id === postId);
  if (postIndex !== -1) {
    posts.splice(postIndex, 1);
    res.status(204).send();
  } else {
    res.status(404).json({ message: 'Post not found' });
  }
});


app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
