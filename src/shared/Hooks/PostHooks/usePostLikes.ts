import { useQuery } from "@tanstack/react-query"
import api from "../../api/axiosRequest"

export default function usePostLikes(postId: string) {

    function getPostsLikes() {
        return api.get(`/posts/${postId}/likes`)
    }

    const { data: postLikes, isLoading: postLikesLoading } = useQuery({
        queryKey: ['likes', postId],
        queryFn: getPostsLikes,
        select: (data) => data.data.data.likes
    })

    return { postLikes, postLikesLoading }
}