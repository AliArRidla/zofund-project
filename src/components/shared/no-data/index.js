import React from 'react'
import { useLocale } from '../../../hooks/use-locale'

const NoData = () => {
  const locale = useLocale()
  return (
    (locale.locale !== 'en'
      ? <div className='container mx-auto flex flex-col py-[50px] items-start body-2 gap-4'>
        <h5 className='text-center'>{locale.locale === 'zh-Hant' ? '即將推出' : '即将推出'}</h5>
        <p>{locale.locale === 'zh-Hant' ? '敬請關注，我們即將推出.' : '敬请关注，我们即将推出.'}</p>

      </div>
      : <div className='container mx-auto flex flex-col py-[50px] items-start body-2 gap-4'>
        <h5 className='text-center'>To be launched</h5>
        <p>Stay tuned, we are launching soon.</p>
      </div>
    )
  )
}
export default NoData
