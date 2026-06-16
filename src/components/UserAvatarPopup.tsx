import React, { useState, type ChangeEvent } from 'react'

import { useStore } from '@/store/store'
import { useAuth } from '@/context/AuthContext'
import { useSaveToCloudinary } from '@/hooks/useSaveToCloudinary'
import { saveUserAvatar } from '@/api/userApi'

import Popup from '@/components/Popup/Popup'

const UserAvatarPopup = ({ onClose }: { onClose: () => void }) => {
  const { user } = useAuth()
  const { uploadImage, isUploading } = useSaveToCloudinary()

  const isFirebaseSaving = useStore((state) => state.isFirebaseSaving)
  const setIsFirebaseSaving = useStore((state) => state.setIsFirebaseSaving)
  const setIsPopupOpen = useStore((state) => state.setIsPopupOpen)

  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0]
      setSelectedFile(file)

      if (previewUrl) {
        URL.revokeObjectURL(previewUrl)
      }

      const generatedUrl = URL.createObjectURL(file)
      setPreviewUrl(generatedUrl)
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!selectedFile) return

    try {
      setIsFirebaseSaving(true)

      const url = await uploadImage(selectedFile, 'memory_game_user_avatar')

      if (!url) {
        console.error('Cloudinary не вернул secure_url')
        return
      }

      if (user) {
        await saveUserAvatar(user.uid, url)

        setSelectedFile(null)
        console.log('Синхронизация с Firebase завершена')
      } else {
        console.warn('Пользователь не авторизован в системе auth')
      }
    } catch (firebaseError) {
      console.error('Ошибка при сохранении аватара в Firebase:', firebaseError)
    } finally {
      setIsFirebaseSaving(false)
      setIsPopupOpen(false)
    }
  }

  const isLoading = isUploading || isFirebaseSaving

  return (
    <Popup onClose={onClose}>
      <div className="w-full max-w-[280px] p-5 rounded-2xl bg-slate-950/80 border border-slate-800/90 backdrop-blur-xl shadow-[0_0_40px_rgba(0,0,0,0.6)] text-center font-sans">
        <h3 className="text-xs font-black text-cyan-400 uppercase tracking-widest mb-4 drop-shadow-[0_0_6px_rgba(6,182,212,0.3)]">
          {isLoading ? 'Uploading data...' : 'Avatar Uplink'}
        </h3>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="file"
            id="avatar-upload-input"
            accept="image/*"
            onChange={handleFileChange}
            disabled={isLoading}
            className="hidden"
          />

          <label
            htmlFor="avatar-upload-input"
            className={`group relative flex flex-col items-center justify-center p-6 rounded-xl border border-dashed transition-all duration-300 ${
              isLoading
                ? 'border-slate-800 bg-slate-950/40 cursor-not-allowed'
                : selectedFile
                  ? 'border-emerald-500/40 bg-emerald-950/5 cursor-pointer'
                  : 'border-slate-700 bg-slate-900/30 hover:border-cyan-500/40 hover:bg-cyan-950/10 cursor-pointer'
            }`}
          >
            {!isLoading && !selectedFile && (
              <div className="absolute inset-0 rounded-xl bg-cyan-500/0 group-hover:bg-cyan-500/5 blur-sm transition-all duration-300" />
            )}

            {previewUrl ? (
              <div className="sds relative mb-2 w-14 h-14 rounded-xl border border-emerald-500/30 overflow-hidden shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                <img
                  src={previewUrl}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-emerald-500/10 mix-blend-color" />
              </div>
            ) : (
              <div
                className={`mb-2 transition-transform duration-300 ${!isLoading && 'group-hover:scale-110'}`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className={`w-6 h-6 ${isLoading ? 'text-slate-500 animate-pulse' : 'text-cyan-500/70 group-hover:text-cyan-400 drop-shadow-[0_0_4px_rgba(6,182,212,0.2)]'}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                  />
                </svg>
              </div>
            )}
            <span
              className={`text-[10px] font-bold tracking-wide uppercase ${
                selectedFile
                  ? 'text-emerald-400'
                  : 'text-slate-400 group-hover:text-slate-200'
              }`}
            >
              {isLoading
                ? 'Syncing...'
                : selectedFile
                  ? selectedFile.name.length > 18
                    ? `${selectedFile.name.slice(0, 15)}...`
                    : selectedFile.name
                  : 'Select Image File'}
            </span>
          </label>

          <button
            type="submit"
            disabled={!selectedFile || isLoading}
            className="w-full py-2 px-4 rounded-xl font-black text-[10px] uppercase tracking-widest border transition-all duration-300 disabled:opacity-30 disabled:pointer-events-none cursor-pointer bg-cyan-950/20 border-cyan-500/40 text-cyan-400 hover:bg-cyan-500/20 hover:border-cyan-400 hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] active:scale-98"
          >
            {isLoading ? 'Transmitting...' : 'Execute Upload'}
          </button>
        </form>
      </div>
    </Popup>
  )
}

export default UserAvatarPopup
