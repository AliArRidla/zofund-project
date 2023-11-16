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
  // console.log(data)
  const [dataChart, setdataChart] = useState({})
  const opt = {
    scales: {
      x: {
        // maxRotation: 0,
        // minRotation: 0,
        angle: 90,
      },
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
    const labels = _.reverse(data?.navs.map((item) => delve(item, 'attributes.navDate')))
    const chartData = _.reverse(data?.navs.map((item) => delve(item, 'attributes.navUnit')))
    // console.log(chartData.length)
    const jumpStep = chartData.length <= 150 ? 10 : 55
    // const modifiedLabels = labels.filter((_, index) => index % jumpStep === 0)
    // const modifiedData = new Array(modifiedLabels.length).fill(null)

    // let dataIdx = 0
    // chartData.forEach((value, index) => {
    //   if (chartData.length <= 15 || index % jumpStep === 0 || index === chartData.length - 1) {
    //     modifiedData[dataIdx] = value
    //     dataIdx++
    //   }
    // })

    let modifiedLabels = labels
    let modifiedData = chartData

    if (chartData.length >= 5) {
      modifiedLabels = labels.filter((_, index) => index % jumpStep === 0)
      modifiedData = chartData.filter((_, index) => index % jumpStep === 0 || index === chartData.length - 1)
      modifiedLabels.push(labels[labels.length - 1])
      modifiedData.push(chartData[chartData.length - 1])
    }

    const objChart = {
      labels: modifiedLabels,
      datasets: [
        {
          data: modifiedData,
          pointRadius: 1, // Set ukuran titik-titik
          pointBackgroundColor: 'rgba(163, 138, 104, 1)', // Warna titik-titik
          borderWidth: 2,
          borderColor: 'rgba(163, 138, 104, 1)', // Warna garis
        },
      ],
    }

    setdataChart(objChart)
  }, [data, dataProducts])

  return (
    <div className="flex flex-col mt-[40px] border-t">
      <div className="container overflow-x-auto border-muted-medium pt-[40px] md:pt-[70px]">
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
