import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../../api/axiosRequest";
import useInvalidateQueries from "../InvalidQueries/InvalidQueries";

export default function useLike(postId: string) {
    const { invalidatePosts, invalidateComments } = useInvalidateQueries()

    const client = useQueryClient()

    function likePost() {
        return api.put(`posts/${postId}/like`)
    }
    const { mutate: like, isPending: likeIsPending, isSuccess: likeIsSuccess } = useMutation({
        mutationFn: likePost,
        onSuccess: () => {
            invalidatePosts(postId)
            client.invalidateQueries({ queryKey: ['likes', postId] })
        }
    })

    function likeComm(commentId: string) {
        return api.put(`posts/${postId}/comments/${commentId}/like`)
    }
    const { mutate: likeComment, isSuccess: likeCommentIsSuccess } = useMutation({
        mutationFn: likeComm,
        onSuccess: () => {
            invalidatePosts(postId)
            invalidateComments(postId)
        }
    })

    return { like, likeIsPending, likeIsSuccess, likeComment, likeCommentIsSuccess }
}