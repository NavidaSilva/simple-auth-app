import { useSelector, useDispatch } from "react-redux";
import { useRef, useState, useEffect } from "react";
import {
  signInFailure,
  signinStart,
  signInSuccess,
} from "../redux/user/userSlice";
import {
  updateUserFailure,
  updateUserStart,
  deleteUserStart,
  deleteUserSuccess,
  deleteUserFailure,
  signOut,
} from "../redux/user/userSlice";

const Profile = () => {
  const fileRef = useRef(null);
  const dispatch = useDispatch();
  const { currentUser, loading, error } = useSelector((state) => state.user);

  // ---------- Local UI state ----------
  const [formData, setFormData] = useState({
    username: currentUser?.username || "",
    email: currentUser?.email || "",
    password: "",
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(
    currentUser?.profilePicture || ""
  );

  // Sync Redux → local form when currentUser changes
  useEffect(() => {
    if (currentUser) {
      setFormData({
        username: currentUser.username || "",
        email: currentUser.email || "",
        password: "",
      });
      setImagePreview(currentUser.profilePicture || "");
    }
  }, [currentUser]);

  // ---------- File preview ----------
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  // ---------- Submit ----------
  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("username", formData.username);
    data.append("email", formData.email);
    if (formData.password) data.append("password", formData.password);
    if (imageFile) data.append("profilePicture", imageFile);

    try {
      dispatch( updateUserStart())
      const res = await fetch(`/api/user/update/${currentUser._id}`, {
        method: "PUT",
        body: data, // **no Content-Type header** – let browser set multipart/form-data
      });

      const json = await res.json();

      if (!res.ok) throw new Error(json.message || "Update failed");
      dispatch(signInSuccess(json));
    } catch (err) {
            dispatch(updateUserFailure(error));
    }
  };

  const handleDeleteAccount = async () => {
    try {
      dispatch(deleteUserStart());
      const res = await fetch(`api/user/delete/${currentUser._id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success === false) {
        return;
      }
      dispatch(deleteUserSuccess());
    } catch (error) {
      dispatch(deleteUserFailure());
    }
  };

  const  handleSignOut = async() =>{
    try {
      await fetch('api/user/signout');
      dispatch(signOut());
    } 
    catch (error){
      console.log(error )
    }

  }

  return (
    <div className="p-3 max-w-lg mx-auto">
      <h1 className="text-3xl font-semibold text-center my-7">Profile</h1>

      {error && <p className="text-red-600 text-center">{error}</p>}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* ----- Image ----- */}
        <input
          type="file"
          ref={fileRef}
          hidden
          accept="image/*"
          onChange={handleFileChange}
        />

        <img
          src={
            imagePreview?.startsWith("data:")
              ? imagePreview
              : imagePreview?.startsWith("http")
              ? imagePreview // external URL (like vecteezy)
              : imagePreview
              ? `http://localhost:3000${imagePreview}` // local upload
              : "/default-avatar.png"
          }
          alt="profile"
          className="h-24 w-24 self-center cursor-pointer rounded-full object-cover mt-2"
          onClick={() => fileRef.current.click()}
        />

        {/* ----- Text fields ----- */}
        <input
          type="text"
          placeholder="Username"
          className="bg-slate-100 rounded-lg p-3"
          value={formData.username}
          onChange={(e) =>
            setFormData({ ...formData, username: e.target.value })
          }
        />
        <input
          type="email"
          placeholder="Email"
          className="bg-slate-100 rounded-lg p-3"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
        <input
          type="password"
          placeholder="Password (leave blank to keep current)"
          className="bg-slate-100 rounded-lg p-3"
          value={formData.password}
          onChange={(e) =>
            setFormData({ ...formData, password: e.target.value })
          }
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-slate-700 text-white p-3 rounded-lg uppercase hover:opacity-95 disabled:opacity-80"
        >
          {loading ? "Updating..." : "Update"}
        </button>
      </form>

      <div className="flex justify-between mt-5">
        <span
          onClick={handleDeleteAccount}
          className="text-red-700 cursor-pointer"
        >
          Delete Account
        </span>
        <span onClick={handleSignOut} className="text-red-700 cursor-pointer">Sign out</span>
      </div>
    </div>
  );
};

export default Profile;
