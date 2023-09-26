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
