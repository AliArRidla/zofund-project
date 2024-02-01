import React, { useState, Suspense } from "react";
import _ from 'lodash'
import * as Yup from 'yup';
import delve from 'dlv'
import { navigate } from "gatsby"
import { useFormik } from "formik";
import { useQuery } from 'react-query'
import queryString from 'query-string'
import axios, { AxiosError } from "axios";
import CryptoJS from 'crypto-js';
import { getLoginPage } from '../../utils'
import { CookieJar } from 'tough-cookie'
import { getLocalizedParams } from '../../utils/localize'
import AuthService from '../../services/auth.service'
import {
  Spinner,
  CustomLink,
  Seo,
} from '../../components'
import { Cta } from "../../components/blocks";


function Login(props: any) {
  const { location } = props
  const result = queryString.parse(location.search)
  const { locale } = getLocalizedParams(result)

  const {
    data, isLoading, isError, status,
  } = useQuery(
    [
      'loginPage',
      { locale },
    ],
    getLoginPage,
  )

  const [error, setError] = useState("");
  const { login, logout } = AuthService
  const jar = new CookieJar();


  interface Login {
    identifier: string,
    password: string,
  }

  const key = CryptoJS.enc.Hex.parse('012345#689abc!ef0123^56789abc&ef');
  const iv = CryptoJS.lib.WordArray.random(16);

  const encrypt = (text: any) => {
    const encryptedData = CryptoJS.AES.encrypt(text, key, { iv: iv }).toString();
    return iv.toString() + encryptedData;
  }

  const onSubmit = async (values: Login) => {
    setError("");
    const password = encrypt(values.password);
    try {
      const response = await login({
        ...values, password
      })
      if (response.status === 200) {
        navigate("/dashboard/private-funds/");
      }


    } catch (err) {
      if (err && err instanceof AxiosError) {
        setError(err.response?.data.error.message);
        // console.error("Error here: ", err);

      } else if (err && err instanceof Error) {

        // console.error("Error there: ", err);
        setError(err.message);
      }

      // console.error("Error: ", err);
    }
  };

  const formik = useFormik({
    initialValues: {
      identifier: "",
      password: "",
    },
    onSubmit,
    validationSchema: Yup.object({
      identifier: Yup.string()
        .email(_.get(data, 'attributes.emailValidationMessage', 'Invalid email address'))
        .required(_.get(data, 'attributes.fieldRequired', 'This field is required')),
      password: Yup.string()
        .required(_.get(data, 'attributes.fieldRequired', 'This field is required'))
        .matches(
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{12,})/,
          _.get(data, 'attributes.passwordValidationMessage', 'Password must contain at least 12 characters, one uppercase, one lowercase, one number and one special case character')
        ),
    
    })
  });


  return (
    <Suspense fallback={<Spinner loading={isLoading} />}>
      <Seo title={'Login'} description={'Login page'} />
      <div className="flex flex-col justify-center">
        <div className="container px-5 flex flex-col md:flex-row m-auto pt-[70px]">
          <div className="md:w-1/2 pb-[70px] md:pb-0">
            <h1 className="mb-4">{data?.attributes.title}</h1>
            <p className="text-[15px] leading-6 text-text-primary">{data?.attributes.content}</p>
            <div className="m-0 mt-2">
              <button
                className={'py-0'}
              >
                <CustomLink {...data?.attributes.reachUsBtn} hasAnimation={true} customCss={`${locale === 'en' ? 'btn-text' : 'btn-text text-[14px]'} text-secondary hover:text-rose`} />
              </button>
            </div>
          </div>
          <div className="md:w-1/2 pb-[20px] md:pb-0 mt-12">
            <div className="flex flex-col justify-center m-auto max-w-[370px]">
              <form onSubmit={formik.handleSubmit} className="flex flex-col gap-3">

                <div className="flex flex-col">
                  <label className={`${locale === 'en' ? 'tag' : 'tag text-[12px]'} mb-1 text-text-primary`}>{data?.attributes.userText}</label>
                  <input
                    name="identifier"
                    value={formik.values.identifier}
                    onChange={formik.handleChange}
                    type="text"
                    className="min-h-[43px] border border-muted-medium px-2 text-[15px] font-light mb-3"
                  />
                  {formik.touched.identifier && formik.errors.identifier && (
                    <span className='text-xs mt-2 text-rose'>{formik.errors.identifier}</span>
                  )}
                </div>
                <div className="flex flex-col">
                  <label className={`${locale === 'en' ? 'tag' : 'tag text-[12px]'} mb-1 text-text-primary`}>{data?.attributes.passwordText}</label>
                  <input
                    name="password"
                    value={formik.values.password}
                    onChange={formik.handleChange}
                    type="password"
                    className="min-h-[43px] border border-muted-medium px-2 font-light mb-9"
                  />
                  {formik.touched.password && formik.errors.password && (
                    <span className='text-xs mt-2 text-rose'>{formik.errors.password}</span>
                  )}
                </div>
                <div className="mt-6 mb-7">
                  <button
                    className="w-full h-[43px] border border-secondary rounded-sm bg-secondary text-white"
                    type="submit" disabled={formik.isSubmitting}>
                    <span className={`${locale === 'en' ? 'btn-text' : 'btn-text text-[14px]'}`}>{delve(data, 'attributes.loginBtn.label')}</span>

                  </button>
                  {error && <span className='text-[11px] text-rose'>{error}</span>}
                </div>
              </form>
              <div>
                <p className="text-[15px] text-text-primary">{data?.attributes.contactUsText}</p>
                <div className="m-0 mt-2">
                  <button
                    className={'py-0 '}
                    type="submit"
                  >
                    <CustomLink {...data?.attributes.contactBtn} hasAnimation={true} customCss={` ${locale === 'en' ? 'btn-text' : 'btn-text text-[14px]'} text-secondary hover:text-rose`} />
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>
        <Cta
          {...data?.attributes.cta}
        />
      </div>

    </Suspense>
  );
}

export default Login;
