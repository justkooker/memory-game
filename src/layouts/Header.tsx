import { useTranslation } from 'react-i18next'

import BackToHomeBtn from '@/components/BackToHomeBtn'

const Header = () => {
  const { t } = useTranslation()
  return (
    <div className="relative top-2 z-10">
      <BackToHomeBtn>{t('home-btn')}</BackToHomeBtn>
    </div>
  )
}

export default Header
