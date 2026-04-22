import themesData from '../data/themesData.json'
type ThemeId = keyof typeof themesData
type ThemeData = (typeof themesData)[ThemeId]

//TODO: delete if not needed
// export const fecthThemes = () => {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       const theme = themes
//       if (theme) {
//         resolve(theme)
//       } else {
//         reject(new Error('Тема не найдена'))
//       }
//     }, 500)
//   })
// }

export const fetchThemeData = (themeId: ThemeId): Promise<ThemeData> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const theme = themesData[themeId]
      if (theme) {
        resolve(theme)
      } else {
        reject(new Error('Тема не найдена'))
      }
    }, 500)
  })
}
