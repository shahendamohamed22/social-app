import { useMutation, useQuery } from "@tanstack/react-query"
import api from "../../api/axiosRequest"
import useInvalidateQueries from "../InvalidQueries/InvalidQueries"
import { useContext } from "react"
import { authContext } from "../../context/AuthContext/AuthContext"

export default function useNotifications() {
    const { invalidateNotifications } = useInvalidateQueries()
    const { token } = useContext(authContext)

    // GET UNREAD NUMBER 
    function unreadNotifications() {
        return api.get("notifications/unread-count")
    }

    const { data: notificationNumber, isLoading } = useQuery({
        queryKey: ['NotificationCount'],
        queryFn: unreadNotifications,
        select: (data) => data.data.data.unreadCount,
        enabled: !!token
    })


    // GET ALL NOTIFICATIONS
    function allNotifications() {
        return api.get("notifications")
    }

    const { data: allnotifications, isLoading: allnotificationsIsLoading } = useQuery({
        queryKey: ['allNotifications'],
        queryFn: allNotifications,
        select: (data) => data.data.data.notifications,
        enabled: !!token
    })

    // GET FIRST 10 
    function Notifications() {
        return api.get("notifications?page=1&limit=7")
    }

    const { data: notifications, isLoading: notificationsIsLoading } = useQuery({
        queryKey: ['Notifications'],
        queryFn: Notifications,
        select: (data) => data.data.data.notifications,
        enabled: !!token
    })


    // MARK ONE NOTIFICATION 
    function markOneNotification(notificationId: string) {
        return api.patch(`notifications/${notificationId}/read`)
    }

    const { mutate: markSingleNotification, isPending: markOneNotificationPending } = useMutation({
        mutationKey: ['markNotifications'],
        mutationFn: markOneNotification,
        onSuccess: () => {
            invalidateNotifications()
        }
    })

    // MARK ONE NOTIFICATION 
    function markAllNotifications() {
        return api.patch("notifications/read-all")
    }

    const { mutate: markNotifications, isPending: markAllNotificationPending } = useMutation({
        mutationKey: ['markNotifications'],
        mutationFn: markAllNotifications,
        onSuccess: () => {
            invalidateNotifications()
        }
    })


    return {
        notificationNumber, isLoading, notifications, notificationsIsLoading, allnotifications, allnotificationsIsLoading
        , markSingleNotification, markOneNotificationPending, markNotifications, markAllNotificationPending
    }
}