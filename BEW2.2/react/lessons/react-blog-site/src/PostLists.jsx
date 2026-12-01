import Post from "./Post";

export default function PostLists({ posts }) {
  return (
    <div>
      {posts.map((post, index) => (
        <Post key={index} {...post} />
      ))}
    </div>
  );
}
