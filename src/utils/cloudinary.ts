const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME

export const getGameImageUrl = (publicId: string) => {
  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/q_auto,f_auto,w_300,h_300,c_fill/${publicId}`
}
