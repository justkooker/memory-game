import { useState } from 'react'

export const useSaveToCloudinary = () => {
  const [isUploading, setIsUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const uploadImage = async (
    file: File,
    presetName: string
  ): Promise<string | null> => {
    setIsUploading(true)
    setError(null)

    try {
      const formData = new FormData()
      formData.append('file', file)
      formData.append('upload_preset', presetName)
      formData.append('cloud_name', import.meta.env.VITE_CLOUDINARY_CLOUD_NAME)

      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUDINARY_CLOUD_NAME}/image/upload`,
        {
          method: 'POST',
          body: formData,
        }
      )
      const data = await response.json()
      console.log(data)
      return data.secure_url
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'Неизвестная ошибка загрузки'
      setError(errorMessage)
      console.error('Cloudinary upload error:', err)
      return null
    } finally {
      setIsUploading(false)
    }
  }

  return { uploadImage, isUploading, error }
}
