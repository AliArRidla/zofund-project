/* eslint-disable no-unused-vars */
/* eslint-disable react/no-unknown-property */

const React = require('react')
const {
  QueryClient,
  QueryClientProvider,
} = require('react-query')
const { CookiesProvider } = require('react-cookie')
const { GlobalProvider } = require('./src/hooks/use-global')
const { LocaleProvider } = require('./src/hooks/use-locale')
const { BreakPointProvider } = require('./src/hooks/use-breakpoints')
const { ProductPageProvaider } = require('./src/hooks/use-products')

const queryClient = new QueryClient()

function callback(
  id,
  phase,
  actualDuration,
  _baseDuration,
  _startTime,
  _commitTime,
  _interactions,
) {
  // Log the render time to the console
  // console.log(`${id} (${phase}) took ${actualDuration} ms`)
}

function getLangQueryParamValue() {
  const currentUrl = window.location.href;
  const urlSearchParams = new URLSearchParams(new URL(currentUrl).search);
  const langValue = urlSearchParams.get('lang');

  return langValue;
}

exports.onRenderBody = ({ setHeadComponents, setPostBodyComponents }) => {
  setHeadComponents([
    <script key="cookiebot-script" dangerouslySetInnerHTML={{__html:`(function(C,oo,k,ie,b,o,t){let a=C.scripts[0],c="en",d=C.createElement(ie),f={at:"de",au:c,ca:c,cz:"cs",dk:"da",ee:"et",no:"nb",se:"sv",uk:c,'zh-CN':'zh','zh-Hant':'zh-hant'},e=f[new URLSearchParams(location.search).get("lang")]||c;d.id=b;d.src="https://consent.cookiebot.com/uc.js";d.dataset.cbid=o;d.dataset.culture=e;d.async=!0;a.parentNode.insertBefore(d,a);})(document,location.hostname,location.search,"script","Cookiebot","82eede3e-3842-472c-a38a-0c02e9798a41","en");` }} />,
  ]);
};

exports.wrapRootElement = (props) => (
  <React.Profiler id="wrap-app" onRender={callback}>
    <CookiesProvider>
      <QueryClientProvider client={queryClient}>
        <LocaleProvider {...props}>
          <BreakPointProvider>
            <GlobalProvider {...props}>
              <ProductPageProvaider {...props}>
                {props.element}
              </ProductPageProvaider>
            </GlobalProvider>
          </BreakPointProvider>
        </LocaleProvider>
      </QueryClientProvider>
    </CookiesProvider>
  </React.Profiler>
)
