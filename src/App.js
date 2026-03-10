import { BrowserRouter, Route, Routes, NavLink } from 'react-router-dom';
import TodoReactIndex from './todo-react/todoReactIndex';
import TodoReduxHome from './todo-redux/todoReduxHome';

function App() {
  return (
    <div className="App">
      <BrowserRouter>

        {/* Navigation Bar */}
        <nav style={styles.nav}>
          <NavLink 
            to="/"
            style={({ isActive }) => isActive ? {...styles.link, ...styles.activeLink} : styles.link}
          >
            Home
          </NavLink>
          <NavLink 
            to="/todoReact" 
            style={({ isActive }) => isActive ? {...styles.link, ...styles.activeLink} : styles.link}
          >
            Todo React
          </NavLink>
          <NavLink 
            to="/todoRedux" 
            style={({ isActive }) => isActive ? {...styles.link, ...styles.activeLink} : styles.link}
          >
            Todo Redux
          </NavLink>
        </nav>

        <Routes>

          {/* Home Route */}
          <Route path='/' element={
            <div style={styles.hero}>
              <h1 style={styles.title}>Welcome to Todo Tracker 📝</h1>
              <p style={styles.subtitle}>
                Just explore and understand how <strong>React</strong> and <strong>Redux</strong> works
              </p>
              <div style={styles.cardContainer}>
                <NavLink to="/todoReact" style={styles.card}>
                  <h2 style={styles.cardIcon}>⚛️</h2>
                  <h3 style={styles.cardTitle}>Todo React</h3>
                  <p style={styles.cardDesc}>State managed using <strong>Context API</strong> and <strong>useState</strong></p>
                </NavLink>
                <NavLink to="/todoRedux" style={styles.card}>
                  <h2 style={styles.cardIcon}>🗂️</h2>
                  <h3 style={styles.cardTitle}>Todo Redux</h3>
                  <p style={styles.cardDesc}>State managed using <strong>Redux Toolkit</strong> and <strong>createSlice</strong></p>
                </NavLink>
              </div>
            </div>
          }/>

          <Route path='/todoReact' element={<TodoReactIndex/>}/>
          <Route path='/todoRedux' element={<TodoReduxHome/>}/>
        </Routes>

      </BrowserRouter>
    </div>
  );
}

const styles = {
  nav: {
    display: 'flex',
    gap: '20px',
    padding: '14px 24px',
    backgroundColor: '#1e1e2e',
  },
  link: {
    color: '#aaa',
    textDecoration: 'none',
    fontSize: '15px',
    fontWeight: '500',
    padding: '6px 16px',
    borderRadius: '6px',
    transition: 'all 0.2s',
  },
  activeLink: {
    color: '#fff',
    backgroundColor: '#3a3a5c',
  },

  // Hero Section
  hero: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '90vh',
    backgroundColor: '#13131f',
    padding: '40px 20px',
    textAlign: 'center',
  },
  title: {
    fontSize: '36px',
    color: '#ffffff',
    marginBottom: '12px',
  },
  subtitle: {
    fontSize: '16px',
    color: '#888',
    marginBottom: '48px',
    maxWidth: '460px',
    lineHeight: '1.6',
  },

  // Cards
  cardContainer: {
    display: 'flex',
    gap: '24px',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#1e1e2e',
    border: '1px solid #2e2e4e',
    borderRadius: '12px',
    padding: '32px 28px',
    width: '220px',
    textDecoration: 'none',
    color: '#ccc',
    transition: 'all 0.2s',
    cursor: 'pointer',
  },
  cardIcon: {
    fontSize: '36px',
    marginBottom: '12px',
  },
  cardTitle: {
    fontSize: '18px',
    color: '#fff',
    marginBottom: '10px',
  },
  cardDesc: {
    fontSize: '13px',
    color: '#888',
    lineHeight: '1.5',
  },
}

export default App;
