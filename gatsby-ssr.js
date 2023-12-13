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
  // console.log('im heeeeeeeeeeeeeee', getLangQueryParamValue())


  // Add the external script to the head of the document
  // setHeadComponents([
  //   <script
  //     key="external-script"
  //     src="https://example.com/external-script.js"
  //     type="text/javascript"
  //   />,
  // ]);

  setHeadComponents([
    <script
      key="Cookiebot"
      id="Cookiebot" 
      src="https://consent.cookiebot.com/uc.js" 
      data-cbid="82eede3e-3842-472c-a38a-0c02e9798a41"
      data-blockingmode="auto" 
      async={true}
      type="text/javascript"
    ></script>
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
