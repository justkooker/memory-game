import { useState, type ComponentProps } from 'react'
import { useNavigate } from 'react-router'
import { useTranslation } from 'react-i18next'
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from 'firebase/auth'

import { auth } from '@/utils/firebase'

const Auth = () => {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleSignUp: NonNullable<ComponentProps<'form'>['onSubmit']> = async (
    e
  ) => {
    e.preventDefault()
    setError(null)
    setIsLoading(true)

    try {
      await createUserWithEmailAndPassword(auth, email, password)
      console.log('Пользователь успешно создан!')
      navigate('/')
    } catch (err: any) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSignIn = async () => {
    setError(null)
    setIsLoading(true)

    try {
      await signInWithEmailAndPassword(auth, email, password)
      console.log('Вход выполнен успешно!')
      navigate('/')
    } catch (err: any) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section className="fixed inset-0 z-[999] mt-5 flex items-center justify-center bg-black/50">
      <form
        onSubmit={handleSignUp}
        className="flex flex-col gap-4 p-6 bg-slate-900 rounded-lg max-w-sm w-full"
      >
        <h2 className="text-white text-lg font-bold">Авторизация</h2>

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <input
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          placeholder={t('email')}
          className="p-2 rounded bg-slate-800 text-white"
          required
        />
        <input
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          placeholder={t('password')}
          className="p-2 rounded bg-slate-800 text-white"
          required
        />

        <button
          type="submit"
          disabled={isLoading}
          className="p-2 rounded bg-cyan-500 text-slate-950 font-medium hover:bg-cyan-400 transition"
        >
          {isLoading ? `${t('loading')}...` : t('sign-up')}
        </button>
        <button
          type="button"
          onClick={handleSignIn}
          disabled={isLoading}
          className="p-2 rounded border border-cyan-500 text-cyan-500 font-medium hover:bg-cyan-500/10 transition"
        >
          {isLoading ? `${t('loading')}...` : t('login')}
        </button>
      </form>
    </section>
  )
}

export default Auth
