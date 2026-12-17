
import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";
import { useAuth } from "../storage/auth";
import Suggestion from "../component/sugestion";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const [posts, setPosts] = useState([]);
  const [Likes, setLikes] = useState([]);
//  const [setOwner,setsetOwner]=useState([]);
  const [openMenu, setOpenMenu] = useState(null);

  const { token, setToken } = useAuth();
  const backend = import.meta.env.VITE_production;

  // Fetch posts and authenticate user
  const authentication = async () => {
    if (!token) {
      console.log("No token found in localStorage");
      return;
    }

    try {
      const response = await fetch(`${backend}/`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (response.status === 401 || data.success === false) {
        localStorage.removeItem("token");
        navigate("/login");
        return;
      }
      //setOwner(data.owner || []);
      setPosts(data.posts || []);
    } catch (err) {
      console.log(err);
    }
  };

  
  // Like or unlike a post
  const handleLike = async (postId) => {
    try {
      const response = await fetch(`${backend}/feed/${postId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        console.log(data.message);
        return;
      }
      
      await authentication();
    } catch (error) {
      console.error(error);
    }
  };
  
  
  // Placeholder for delete functionality
  const handledelete = async (postId) => {
    try {
      const response = await fetch(`${backend}/delete/${postId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
  
      const data = await response.json();
  
      if (response.ok) {
        alert("Post deleted successfully");
  
        setPosts((prevPosts) =>
          prevPosts.filter((post) => post._id !== postId)
        );
  
        setOpenMenu(null);
      } else {
        alert(data.message || "Failed to delete post");
      }
    } catch (error) {
      console.error(error);
    }
  };

useEffect(() => {
  if (token) {
    authentication();
  } else {
    setPosts([]);
    navigate("/login");
  }
}, [token]);

// Toggle post dropdown menu
const toggleMenu = (postId) => {
  setOpenMenu((current) =>
    current === postId ? null : postId
  );
};

return (
  <div className="min-h-screen text-white">
      {/* Feed */}
      <div className="ml-44 flex-1 flex justify-center">
        <div className="w-full max-w-5xl">
          {posts.map((post) => (
            <div key={post._id} className="mb-4">
              {/* Post Header */}
              <section className="flex items-center gap-3 p-3 min-h-20">
                {/* Left Profile Picture */}
                <div className="shrink-0">
                  <img
                    src={post.profilePic}
                    alt="Profile"
                    className="h-13 w-13 rounded-full object-cover"
                  />
                </div>

                {/* Username and Caption */}
                <div className="flex flex-col flex-1 min-w-0 gap-1">
                  <div className="rounded-md px-3 py-1 font-semibold">
                    {post.postuser}
                  </div>

                  <div className="text-white rounded-md px-3 py-2 break-words">
                    {post.postcaption}
                  </div>
                </div>

                {/* Hamburger Dropdown */}
                <div className="relative shrink-0">
                  <button
                    type="button"
                    onClick={() => toggleMenu(post._id)}
                    aria-label="Post options"
                    aria-expanded={openMenu === post._id}
                    className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-gray-800 cursor-pointer"
                  >
                    <FontAwesomeIcon icon={faBars} />
                  </button>

                  {openMenu === post._id && (
                    <div className="absolute right-0 top-full z-50 mt-1 w-[200px] overflow-hidden rounded-lg border border-gray-700 bg-gray-800 shadow-xl">
                      <button
                        type="button"
                        onClick={() => setOpenMenu(null)}
                        className="block w-full px-4 py-2 text-left hover:bg-gray-700"
                      >
                        Close Menu
                      </button>
                      <button
                        type="button"
                        onClick={() => handledelete(post._id)}
                        className="block w-full px-4 py-2 text-left text-red-400 hover:bg-gray-700"
                      >
                        Delete Post
                      </button>
                    </div>
                  )}
                </div>
              </section>

              {/* Post Image */}
              <img
                src={post.posturl}
                alt="Post"
                className="w-full max-h-[600px] object-cover"
              />

              {/* Post Actions */}
              <div className="flex justify-around items-center h-15">
                <button
                  type="button"
                  onClick={() => handleLike(post._id)}
                  className="hover:text-blue-400"
                >
                  🤍 {post.postlike} Like
                </button>

                <button type="button" className="hover:text-blue-400">
                  💬 Comment
                </button>

                <button type="button" className="hover:text-blue-400">
                  📤 Share
                </button>
              </div>

              <hr className="border-gray-700" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;
