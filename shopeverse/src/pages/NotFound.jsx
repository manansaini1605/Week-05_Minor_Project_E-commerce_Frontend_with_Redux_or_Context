import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <main>
      <h1>404 - Page Not Found</h1>

      <Link to="/">
        Go Back Home
      </Link>
    </main>
  );
};

export default NotFound;