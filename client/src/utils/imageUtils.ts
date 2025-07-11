
export const getProfilePicUrl = (profile_pic?: string): string | undefined => {
    if (!profile_pic || profile_pic.trim() === "") return undefined;
  
    if (profile_pic.startsWith("http")) return profile_pic;
  
    return `http://localhost:3000${profile_pic.startsWith("/") ? "" : "/"}${profile_pic}`;
  };
  