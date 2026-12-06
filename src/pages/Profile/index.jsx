import { useParams } from "react-router-dom";
import NotFound from "@/pages/NotFound";

function Profile() {
  const { username } = useParams();

  // URL hợp lệ phải có dạng /@username
  if (!username.startsWith("@")) return <NotFound />;

  return <div className="p-6">Profile: {username.slice(1)}</div>;
}

export default Profile;
