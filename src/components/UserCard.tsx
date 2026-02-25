import { useQuery, useMutation} from "@tanstack/react-query";
import { toast} from 'sonner'
import { checkIfFollowingUser, unfollowGithubUser } from "../github";
import {FaGithubAlt, FaUserMinus, FaUserPlus} from "react-icons/fa";
import type { GitHubUser } from "../types";

const UserCard = ({user } : { user: GitHubUser }) => {
    //Query to check if the current user is following the displayed user
    const {data: isFollowing} = useQuery({
        queryKey: ['followingStatus', user.login],
        queryFn: () => checkIfFollowingUser(user.login),
        enabled: !!user.login
    })

// mutation to follow the user
const followMutation = useMutation({
    mutationFn: () => unfollowGithubUser(user.login),
    onSuccess: () => {
        toast.success(`You are now following ${user.login}`);
        refetch(); // Refetch the following status after successfully following the user
    },
    onError: (error) => {
        toast.error(error.message);
    }
})


// mutation to unfollow the user
const unfollowMutation = useMutation({
    mutationFn: () => unfollowGithubUser(user.login),
    onSuccess: () => {
        toast.success(`You are no longer following ${user.login}`);
        refetch(); // Refetch the following status after successfully unfollowing the user
    },
    onError: (error) => {
        toast.error(error.message);
    }
})

const { refetch } = useQuery({
    queryKey: ['followingStatus', user.login],
    queryFn: () => checkIfFollowingUser(user.login),
    enabled: !!user.login
})

const handleFollow = () => {
    if (isFollowing) {
        unfollowMutation.mutate();
    } else {
        followMutation.mutate();
    }
}
    return ( 
         <div className="user-card">
            <img src={user.avatar_url} alt={user.name} className="avatar" />
            <h2>{user.name || user.login}</h2>
            <p className="bio">{user.bio}</p>

            <div className="user-card-buttons">

                <button disabled={unfollowMutation.isPending || followMutation.isPending} onClick={handleFollow} className={`follow-btn ${isFollowing ? 'following' : ''}`}>
                    {isFollowing ? (
                        <>
                        <FaUserMinus className='follow-icon' /> Following
                        </>
                    ) : ( 
                        <>
                        <FaUserPlus className='follow-icon' /> Follow User
                        </>
                    )}
                </button>
                  <a href={user.html_url} className="profile-btn" target="_blank" rel="noopener noreferrer">View GitHub Profile</a>
            </div>

          

            <FaGithubAlt  /> View GitHub Profile

        </div>
         );
}
 
export default UserCard;