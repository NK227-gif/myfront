
import UserCard from "../components/UserCard";

function Home({ user }) {
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-100 via-indigo-200 to-purple-200 p-8 flex flex-col items-center">
      <h1 className="text-4xl font-extrabold mb-8 text-gray-800">
        Welcome to Home Page
      </h1>

      {/* Show user card if signed up */}
      {user ? (
        <UserCard name={user.name} email={user.email} />
      ) : (
        <p className="text-gray-700">No user signed up yet.</p>
      )}
    </div>
  );
}

export default Home;
