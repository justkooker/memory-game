import { useState, type ChangeEvent } from 'react'
import { useTranslation } from 'react-i18next'
import clsx from 'clsx'

import { DEFAULT_USER_AVATAR } from '@/constants'
import { saveUserName } from '@/api/userApi'
import { useStore } from '@/store/store'
import { useAuth } from '@/context/AuthContext'

import TransitionGuard from '@/components/TransitionGuard'
import UserAvatarPopup from '@/components/UserAvatarPopup'
import Button from '@/components/Button'

const Settings = () => {
  const { t, i18n } = useTranslation()
  const { user } = useAuth()

  const userName = useStore((state) => state.userName)
  const userAvatar = useStore((state) => state.avatarUrl)
  const isLoading = useStore((state) => state.isLoading)
  const isPopupOpen = useStore((state) => state.isPopupOpen)
  const startOverlay = useStore((state) => state.start)
  const stopOverlay = useStore((state) => state.stop)
  const isFetching = useStore((state) => state.isFetching)
  const fetchUserData = useStore((state) => state.fetchUserData)

  const [name, setName] = useState('')
  const [isChangingAvatar, setIsChangingAvatar] = useState(false)
  const [isChangingName, setIsChangingName] = useState(false)

  const curentUserAvatar = userAvatar || DEFAULT_USER_AVATAR

  const handleLanguageChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const nextLang = event.target.value
    i18n.changeLanguage(nextLang)
  }
  const isScreenLocked = isLoading || isPopupOpen

  const handleUserNameChange = (e: ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value)
  }
  const handleUserNameSave = async () => {
    if (isChangingName && user) {
      setIsChangingName(false)
      await saveUserName(user.uid, name)
      setName('')
      setIsChangingName(false)
      await fetchUserData(user.uid)
    }
    if (!isChangingName) {
      setIsChangingName(true)
    }
  }

  const changeAvatar = () => {
    setIsChangingAvatar(true)
    startOverlay()
  }
  const onClosePopup = () => {
    setIsChangingAvatar(false)
    setTimeout(() => {
      stopOverlay()
    }, 500)
  }

  return (
    <>
      <TransitionGuard keepOverlay={isScreenLocked} />
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-[320px] p-6 rounded-2xl bg-slate-950/60 border border-slate-800/80 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.4)] font-sans select-none">
        <h1 className="text-xl font-black text-white uppercase tracking-widest text-center mb-6 drop-shadow-[0_0_8px_rgba(255,255,255,0.1)]">
          {t('settings')}
        </h1>
        <div className="flex flex-col items-center mb-5">
          <div className="relative group cursor-pointer">
            <div className="absolute inset-0 rounded-full bg-cyan-500/10 blur-md group-hover:bg-cyan-500/20 transition-all duration-300" />

            <img
              src={curentUserAvatar}
              alt="User Avatar"
              className="relative w-20 h-20 rounded-xl border border-cyan-500/40 object-cover shadow-[0_0_20px_rgba(6,182,212,0.15)] group-hover:border-cyan-400 transition-all duration-300"
            />

            <button
              onClick={changeAvatar}
              className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-slate-900 border border-cyan-500/60 flex items-center justify-center text-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.3)] hover:bg-cyan-950 hover:text-cyan-300 hover:border-cyan-400 hover:scale-110 active:scale-95 transition-all duration-300 group-hover:shadow-[0_0_15px_rgba(6,182,212,0.6)] cursor-pointer"
              title="Upload new avatar"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-3 h-3"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" y1="3" x2="12" y2="15" />
              </svg>
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-2 mb-5 items-center w-full">
          {!isChangingName ? (
            <span
              className={clsx(
                ' font-bold text-slate-200 tracking-wide drop-shadow-[0_0_6px_rgba(255,255,255,0.1)]',
                isFetching
                  ? 'animate-pulse text-xs font-normal'
                  : 'text-sm font-bold'
              )}
            >
              {isFetching
                ? 'Changing name...'
                : userName || user?.displayName || 'Space Cadet'}
            </span>
          ) : (
            <input
              type="text"
              maxLength={20}
              value={name}
              aria-label="Change user name"
              onChange={handleUserNameChange}
              className="w-full text-center py-2 px-3 rounded-xl border border-slate-800 bg-slate-900/50 text-xs font-bold text-cyan-400 outline-none focus:border-cyan-500/50 focus:shadow-[0_0_10px_rgba(6,182,212,0.1)] transition-all duration-300"
            />
          )}
          <Button
            onClick={handleUserNameSave}
            variant="secondary"
            className="w-full mt-1 text-[9px] font-black uppercase tracking-widest px-4 py-1.5 rounded-lg"
          >
            {isChangingName ? t('save-name-btn') : t('change-name-btn')}
          </Button>
        </div>
        <div className="flex flex-col gap-2">
          <label
            htmlFor="language-select"
            className="text-[10px] font-bold uppercase tracking-wider text-slate-500 pl-1"
          >
            {t('language')}
          </label>

          <select
            name="language"
            id="language-select"
            value={i18n.language}
            onChange={handleLanguageChange}
            className="w-full py-2.5 px-3 rounded-xl border border-slate-800 bg-slate-900/40 text-xs font-bold text-slate-300 outline-none cursor-pointer transition-all duration-300 hover:border-slate-700 hover:text-white focus:border-cyan-500/50 focus:shadow-[0_0_15px_rgba(6,182,212,0.1)] appearance-none"
            style={{
              backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2306b6d4'><path stroke-linecap='round' stroke-linejoin='round' stroke-width='3' d='M19 9l-7 7-7-7'/></svg>")`,
              backgroundPosition: 'right 12px center',
              backgroundSize: '12px',
              backgroundRepeat: 'no-repeat',
            }}
          >
            <option value="en" className="bg-slate-950 text-slate-300">
              {t('lang-en')}
            </option>
            <option value="ru" className="bg-slate-950 text-slate-300">
              {t('lang-ru')}
            </option>
            <option value="uk" className="bg-slate-950 text-slate-300">
              {t('lang-uk')}
            </option>
          </select>
        </div>
      </div>
      {isChangingAvatar && <UserAvatarPopup onClose={onClosePopup} />}
    </>
  )
}

export default Settings
