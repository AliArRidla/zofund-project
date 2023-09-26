import React from 'react'
import _ from 'lodash'
import delve from 'dlv'
import { getStrapiMedia } from '../../../utils'
import { sanitizedData } from '../../../helpers/format-description'
import CustomLink from '../../shared/custom-link'
import { useLocale } from '../../../hooks/use-locale'

const SectionTextBig = ({
  title,
  textContentRight,
  image,
  btnLinks,
}) => {
  const { locale } = useLocale()
  function replaceWithBr() {
    return title.replace(/\\n/g, '<br />')
  }

  return (
    <div className="flex flex-col-reverse md:flex-row w-full gap-8 pt-[100px]" data-type={_.kebabCase(title)}>
      <div className='relative md:w-7/12 md:overflow-x-clip md:h-[596px] pr-5 md:pr-0'>
        <div className="md:absolute inset-y-0 md:right-10 h-[300px] md:h-[596px] w-full md:w-[1072px]">
          {delve(image, 'data') && (
            <img
              className="w-full h-full object-fill md:object-cover absolute md:relative right-[20px]"
              src={getStrapiMedia(delve(image, 'data.attributes.url'))}
              alt={delve(image, 'data.attributes.alternativeText')}
            />
          )}
        </div>
      </div>
      <div className="md:w-5/12 flex flex-col items-start justify-center px-4 md:px-8 md:px-[20px] ">
        <div className='max-w-[400px] flex flex-col items-start justify-center'>
          <h2 className="text-center mb-[16px] ">
            <div dangerouslySetInnerHTML={sanitizedData(replaceWithBr())} />
          </h2>
          <div className="w-full mb-[40px]">
            <div
              className={'prose section-large text-left text-[15px] text-text-primary leading-[24px]'}
              dangerouslySetInnerHTML={sanitizedData(textContentRight)}
            />
          </div>
          <div className="m-0 mt-0 w-full">
            {btnLinks && _.map(btnLinks, (btn) => (
              <button
                key={btn.id}
                className={'pb-2 '}
              >
                <CustomLink
                  {...btn}
                  locale={locale}
                  customCss={`${locale !== 'en' ? 'btn-text text-[14px]' : 'btn-text'} font-medium tracking-[1px] leading-[24px] hover:text-rose text-secondary`}
                  hasAnimation={true} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default SectionTextBig
