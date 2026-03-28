import { BrowserRouter, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom';

// Detailed Static Data
const BLOG_POSTS = [
  {
    id: 1,
    title: "Mastering React Hooks",
    author: "Admin",
    date: "March 20, 2024",
    readTime: "5 min read",
    category: "Development",
    excerpt: "Learn how to manage state and side effects efficiently using useState and useEffect...",
    content: "React Hooks changed the way we write components. By using functional components instead of classes, we can share logic more easily. In this post, we explore the nuances of the dependency array in useEffect and how to create custom hooks for local storage."
  },
  {
    id: 2,
    title: "Why Vite is the Future",
    author: "Tech Team",
    date: "March 22, 2024",
    readTime: "4 min read",
    category: "Tools",
    excerpt: "Vite provides a lightning-fast development experience compared to Create React App...",
    content: "Vite uses native ES modules to serve code instantly. Unlike Webpack, which bundles the entire app before starting the server, Vite only processes the code you are currently working on. This results in nearly instant Hot Module Replacement (HMR)."
  },
  {
    id: 3,
    title: "Styling with Tailwind CSS",
    author: "UI Designer",
    date: "March 25, 2024",
    readTime: "6 min read",
    category: "Design",
    excerpt: "Utility-first CSS is a game changer for rapid UI development and maintaining consistency...",
    content: "Tailwind allows developers to build custom designs without leaving their HTML. By using utility classes like 'flex', 'pt-4', and 'text-center', you can build complex layouts very quickly while keeping your CSS bundle size small."
  }
];

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#f4f4f4', minHeight: '100vh' }}>
        {/* Navigation Header */}
        <nav style={{ backgroundColor: '#333', color: 'white', padding: '15px 50px', display: 'flex', justifyContent: 'space-between' }}>
          <h2 style={{ margin: 0 }}>My Tech Blog</h2>
          <Link to="/" style={{ color: 'white', textDecoration: 'none', alignSelf: 'center' }}>Home</Link>
        </nav>

        <div style={{ maxWidth: '1000px', margin: '40px auto', padding: '0 20px' }}>
          <Routes>
            <Route path="/" element={<BlogList />} />
            <Route path="/post/:postId" element={<PostDetail />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

// 1. Home Page: Static posts as cards 
function BlogList() {
  return (
    <div>
      <h1 style={{ marginBottom: '30px' }}>Latest Articles</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '25px' }}>
        {BLOG_POSTS.map(post => (
          <div key={post.id} style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
            <span style={{ color: '#007bff', fontSize: '0.8rem', fontWeight: 'bold' }}>{post.category}</span>
            <h3 style={{ margin: '10px 0' }}>{post.title}</h3>
            <p style={{ color: '#666', fontSize: '0.9rem' }}>{post.excerpt}</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px' }}>
              <span style={{ fontSize: '0.8rem', color: '#999' }}>{post.readTime}</span>
              <Link to={`/post/${post.id}`} style={{ color: '#007bff', fontWeight: 'bold', textDecoration: 'none' }}>Read More →</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// 2. Single Post Detail Route 
function PostDetail() {
  const { postId } = useParams();
  const navigate = useNavigate();
  const post = BLOG_POSTS.find(p => p.id === parseInt(postId));

  if (!post) return <h2>Post not found!</h2>;

  return (
    <div style={{ backgroundColor: 'white', padding: '40px', borderRadius: '10px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
      <button onClick={() => navigate('/')} style={{ marginBottom: '20px', cursor: 'pointer' }}>← Back to Feed</button>
      <span style={{ display: 'block', color: '#007bff', fontWeight: 'bold' }}>{post.category}</span>
      <h1 style={{ fontSize: '2.5rem', margin: '10px 0' }}>{post.title}</h1>
      <div style={{ color: '#888', marginBottom: '30px', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>
        By {post.author} | {post.date} | {post.readTime}
      </div>
      <p style={{ lineHeight: '1.8', fontSize: '1.1rem', color: '#333' }}>
        {post.content}
      </p>
      <p style={{ lineHeight: '1.8', fontSize: '1.1rem', color: '#333', marginTop: '20px' }}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
      </p>
    </div>
  );
}