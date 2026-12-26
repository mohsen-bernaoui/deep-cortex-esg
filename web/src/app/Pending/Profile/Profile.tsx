import { useState, useEffect } from "react";
import {
  useGetProfile,
  useUpdateProfile,
} from "@/Hooks/Service/Pending/Use-User";
import { UserId } from "@/LocalStorageUtils/Local Storage Utils";
import { UserInformation } from "@/Types/User/UserInformation";
import { User } from "@/Types/User/User";
import UserProfile from "./UserProfile";

export default function ProfilePage() {
  const userId = UserId() as string;

  // Fetching user profile data using useQuery
  const { data: profileData, isLoading, isError } = useGetProfile(userId);
  const { mutate: updateInformation } = useUpdateProfile(userId);

  const [user, setUser] = useState<User | null>(null);
  const [userInfo, setUserInfo] = useState<UserInformation | null>(null);

  // Handle user profile data after it's fetched
  useEffect(() => {
    if (profileData) {
      setUser(profileData.User);
      setUserInfo(profileData.UserInformation);
    }
  }, [profileData]);

  // Update user information logic
  const handleUpdateUserInfo = async (data: Partial<UserInformation>) => {
    updateInformation(data);

    if (userInfo) {
      setUserInfo({
        ...userInfo,
        ...data,
        updatedAt: new Date(),
      });
    }
  };

  // Handle loading and error states
  if (isLoading) {
    return <div>Loading user profile...</div>;
  }

  if (isError || !profileData) {
    return <div>Error loading user profile</div>;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1 bg-background">
        {user && userInfo && (
          <UserProfile
            user={user}
            userInfo={userInfo}
            onUpdateUserInfo={handleUpdateUserInfo}
          />
        )}
      </main>
    </div>
  );
}
