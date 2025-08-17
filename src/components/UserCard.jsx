function UserCard({ name, email }) {
  return (
    <div className="bg-white shadow-md p-6 rounded-lg text-left">
      <h2 className="text-lg font-bold text-indigo-700">{name}</h2>
      <p className="text-gray-600">{email}</p>
    </div>
  );
}

export default UserCard;
