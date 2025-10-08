import { HttpStatusCode } from 'axios'
import { notificationApi } from '../client/api'
import { NotificationInterace } from '@/components/layout-provider'


interface useNotificationHookInterface {
    status: HttpStatusCode,
    data: NotificationInterace
}

function useNotificationHook() {
    const findAllUserNotification = async (perPage: number, page: number): Promise<useNotificationHookInterface> => {
        try {
            const response = await notificationApi.userNotificationControllerFindAll(page, perPage)

            return {
                status: response.status,
                // @ts-expect-error: Type mismatch
                data: response.data
            }
        } catch (error: any) {
            return {
                status: error.response.status,
                data: error.reponse.data
            }
        }
    }


    const deleteUserNotiication = async (notiicationID: string) => {
        const response = await notificationApi.userNotificationControllerDeleteAll(notiicationID)
        return {
            status: response.status,
            data: response.data
        }

    }

    return {
        findAllUserNotification,
        deleteUserNotiication
    }
}

export default useNotificationHook