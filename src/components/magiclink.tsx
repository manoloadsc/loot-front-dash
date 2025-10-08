import { useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import axios from 'axios'

const MagicLink = () => {
    const [searchParams] = useSearchParams()
    const navigate = useNavigate()

    useEffect(() => {
        const code = searchParams.get('code')
        if (!code) {
            alert('Código inválido')
            navigate('/login')
            return
        }

        const verifyMagicLink = async () => {
            try {
                const response = await axios.get(`https://api.loot.cx/api/auth/magic?code=${code}`)
                const { accessToken } = response.data
                localStorage.setItem('token', accessToken)
                // window.location.href = '/home'

                navigate('/home')
                setTimeout(() => window.location.reload(), 100)

            } catch (err) {
                navigate('/login')
                setTimeout(() => window.location.reload(), 100)

            }
        }

        verifyMagicLink()
    }, [navigate, searchParams])

    return <p className="text-center p-4">Autenticando... ✨</p>
}

export default MagicLink