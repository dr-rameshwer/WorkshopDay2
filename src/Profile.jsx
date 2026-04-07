import { useStore } from "./store/store";

const Profile = () => {
  // access global state (read)
  const user = useStore((state) => state.user);

  // access function to update global state
  const setUser = useStore((state) => state.setUser);

  // function to update user
  const handleUpdate = () => {
    setUser({ name: "Updated User" });
    // updates global state
  };

  return (
    <div>
      <h2>User Profile</h2>

      {/* show current user */}
      <p>{user ? user.name : "No User"}</p>

      {/* button to update global state */}
      <button onClick={handleUpdate}>Update User</button>
    </div>
  );
};

export default Profile;
