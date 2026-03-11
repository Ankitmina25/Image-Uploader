import React, { useState,useEffect } from "react";
import axios from "axios"
const Feed = () => {

  const [posts, setPost] = useState([
    {
      _id: "1",
     image:"https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d",
      caption: "Demo Post"
    }
  ]);
    useEffect(()=>{
            axios.get("http://localhost:3000/get-image").then((res)=>{
                setPost(res.data.post)
            })
    },[])
  return (
    <section className="feed-section">

      {posts.length > 0 ? (
        posts.map((post) => (
          <div key={post._id} className="post-card">
            <img src={post.image} alt={post.caption} />
            <p>{post.caption}</p>
          </div>
        ))
      ) : (
        <h1>No Post Available</h1>
      )}

    </section>
  );
};

export default Feed;