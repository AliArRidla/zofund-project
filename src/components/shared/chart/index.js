/* eslint-disable import/no-extraneous-dependencies */
import React, { useEffect, useState } from 'react'
import _ from 'lodash'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import delve from 'dlv'
import { Line } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
)

// from my array navunit get the max and min value
const getMaxMin = (data) => {
  const values = _.reverse(data?.navs.map((item) => delve(item, 'attributes.navUnit')))
  const max = _.maxBy(values, (o) => o)
  const min = _.minBy(values, (o) => o)
  return {
    max,
    min,
  }
}

const ChatNav = ({
  dataProducts,
  data,
}) => {
  const [dataChart, setdataChart] = useState({})
  const opt = {
    scales: {
      y: {
        suggestedMin: getMaxMin(data).min - 5,
        suggestedMax: getMaxMin(data).max + 5,
      },
    },
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: false,
      },
    },
    elements: {
      line: {
        tension: 0,
        borderColor: 'rgba(163, 138, 104, 1)',
        borderWidth: 2,
      },
      point: {
        radius: 0,
      },
    },
  }
  useEffect(() => {
    const objChart = {

      labels: _.reverse(data?.navs.map((item) => delve(item, 'attributes.navDate'))),
      datasets: [
        {
          data: _.reverse(data?.navs.map((item) => delve(item, 'attributes.navUnit'))),
        },
      ],
    }

    setdataChart(objChart)
  }, [data, dataProducts])

  return (
    <div className="flex flex-col mt-[40px] border-t">
      <div className="container overflow-x-auto border-muted-medium  pt-[40px] md:pt-[70px]">
        <div className="flex flex-col mb-4 md:mb-8">
          <h4>{delve(dataProducts, 'priceChart.title')}</h4>
        </div>
      </div>
      <div className='md:min-h-[530px]'>
        {!_.isEmpty(dataChart) && <Line options={opt} data={dataChart} />}
      </div>
    </div>

  )
}

export default ChatNav
