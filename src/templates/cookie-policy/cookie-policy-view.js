/* eslint-disable no-unused-vars */
import React from 'react'
import queryString from 'query-string'
import delve from 'dlv'
import _ from 'lodash'
import {
  Seo,
  BlockManager,
} from '../../components'
import content from './content.json'

const TeamView = ({ location }) => {
  const parsed = queryString.parse(delve(location, 'search'))
  const lang = delve(parsed, 'lang', 'en')
  const data = content[lang];
  const privacyPreferenceCenter = data.privacy_reference_center
  const manageConsentPreference = data.manage_consent_preference

  return (
    <div>
      <Seo title={'Cookie Policy'} />
      <div className="md:mx-auto my-10">
				<h1 className="text-center my-2 mb-5">{ data.title }</h1>
        <div className="md:max-w-[875px] mx-auto w-full pt-5">
          <h3 className="text-center my-2 mb-5">{ privacyPreferenceCenter.title }</h3>
          <p>{ privacyPreferenceCenter.description }</p>
          <div className="w-full text-center">
            <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-5 mb-5">{ privacyPreferenceCenter.button }</button>
          </div>
        </div>

        <div className="md:max-w-[875px] mx-auto w-full pt-5">
          <h3 className="text-center my-2">{ manageConsentPreference.title }</h3>
          { manageConsentPreference.data.map((x) => {
            return (
              <div className="mb-5">
                <h4 className="text-center">{ x.title }</h4>
                <div className="w-full text-center">
                  <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mb-5">{ x.button }</button>
                </div>
                <p>{ x.description }</p>
              </div>
            )
          })}
        </div>

        <div className="md:max-w-[875px] mx-auto w-full pt-5">
          <table class="min-w-full bg-white border border-gray-300">
            <thead>
              <tr>
                <th class="py-2 px-4 font-bold border w-1/3">Cookie Name</th>
                <th class="py-2 px-4 font-bold border w-1/3">Default Expiration Time</th>
                <th class="py-2 px-4 font-bold border w-1/3">Description</th>
              </tr>
            </thead>
            <tbody>
              {data.cookies.map(x => (
                <tr>
                  <td class="py-2 px-4 border w-1/3">{x.cookie_name}</td>
                  <td class="py-2 px-4 border w-1/3">{x.expiration_time}</td>
                  <td class="py-2 px-4 border w-1/3">{x.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default TeamView
