/* eslint-disable no-param-reassign */
const sortArray = (array) => {
  const result = array?.sort((a, b) => {
    const dateA = new Date(a.attributes.navDate)
    const dateB = new Date(b.attributes.navDate)
    return dateB - dateA
  })
  return result
}

export const groupByYear = (array) => {
  const result = array?.reduce((r, a) => {
    r[a.attributes.navDate.slice(0, 4)] = [
      ...(r[a.attributes.navDate.slice(0, 4)] || []),
      a,
    ]
    return r
  }, {})
  return result
}

export const getLastValue = (array) => {
  const result = array && Object.keys(array).map((key) => array[key][0])
  return result
}

export const getLastNavByYear = (array) => {
  const sortArrayRes = sortArray(array)
  const objByYears = groupByYear(sortArrayRes)
  const getLastValueByYear = getLastValue(objByYears)
  return {
    objByYears,
    getLastValueByYear,
  }
}

export const groupByMonth = (array) => {
  const result = array.reduce((r, a) => {
    const yearMonth = a.attributes.navDate.slice(0, 7); // Ambil tahun dan bulan
    r[yearMonth] = [...(r[yearMonth] || []), a];
    return r;
  }, {});
  return result;
};


export const getNavForPeriod = (array, months) => {
  // Sort the array by date
  const sortedArray = sortArray(array);

  // Get the current date
  const currentDate = new Date();

  // Calculate the start date for the period based on the number of months
  const startDate = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() - months,
    1
  );

  // Initialize a variable to store the last navUnit value for the period
  let lastNavValue = null;

  // Loop through each item in the sorted array
  sortedArray.forEach((item) => {
    const navDate = new Date(item.attributes.navDate);    
    // Check if the navDate falls within the period
    if (navDate >= startDate && navDate <= currentDate) {
      // Update the lastNavValue with the current navUnit value
      lastNavValue = item.attributes.navUnit;
    }
  });

  // Return the last navUnit value for the period
  return lastNavValue;
};


export const getLastNavForPeriod = (array, period) => {
  // Sort the array by date
  const sortedArray = sortArray(array);

  // Get the current date
  const currentDate = new Date();

  // Calculate the start date for the period based on the number of months
  const startDate = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() - period,
    1
  );

  // Initialize a variable to store the last navUnit value for the period
  let lastNavValue = null;

  // Loop through each item in the sorted array
  sortedArray.forEach((item) => {
    const navDate = new Date(item.attributes.navDate);    

    // Check if the navDate falls within the period
    if (navDate >= startDate && navDate <= currentDate) {
      // Update the lastNavValue with the current navUnit value
      lastNavValue = item.attributes.navUnit;    
    }
  });

  // Return the last navUnit value for the period
  return lastNavValue;
};



const sortArrayMonth = (array) => {
  return array.sort((a, b) => new Date(a.attributes.navDate) - new Date(b.attributes.navDate));
};

const sortArrayMonthReverse = (array) => {
  return array.sort((a, b) => new Date(b.attributes.navDate) - new Date(a.attributes.navDate));
};
// Fungsi untuk mendapatkan nilai NAV terakhir pada akhir bulan sebelumnya
// Fungsi untuk mendapatkan nilai NAV terakhir pada akhir bulan sebelumnya
export const getLastNavForOneMonth = (array) => {  
  // Sort the array by date in reverse order
  const sortedArray = sortArrayMonthReverse(array);

  // Get the current date
  const currentDate = new Date();

  // Calculate the end date for the period based on the last day of the previous month
  const endDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), 0);  

  // Initialize a variable to store the last navUnit value for the period
  let lastNavValue = null;

  // Initialize a variable to store the closest nav date
  let closestNavDate = null;

  // Loop through each item in the sorted array
  for (let i = 0; i < sortedArray.length; i++) {
    const navDate = new Date(sortedArray[i].attributes.navDate);    

    // Check if the navDate is the end date of the previous month
    if (navDate.toDateString() === endDate.toDateString()) {
      // Update the lastNavValue with the current navUnit value
      lastNavValue = sortedArray[i].attributes.navUnit;      
      break;
    }

    // If no exact match is found, update the closest nav date and value if the navDate is before the endDate
    if (navDate <= endDate) {
      closestNavDate = navDate;
      lastNavValue = sortedArray[i].attributes.navUnit;      
    }
  }

  // Return the last navUnit value for the period
  return lastNavValue;
};

const waitData = async (navData) => {
  while (navData.length === 0) {
    await new Promise(resolve => setTimeout(resolve, 1000)); // Tunggu 1 detik
  }
};


export const identifyMonthAndDate = async (navData, monthsBefore) => {
  await waitData(navData);
  const currentDate = new Date(navData[0].attributes.navDate);
  const targetDate = new Date(currentDate);
  targetDate.setMonth(targetDate.getMonth() - monthsBefore);

  const targetYear = targetDate.getFullYear();
  const targetMonth = targetDate.getMonth() + 1; // Bulan dimulai dari 0 (Januari) hingga 11 (Desember)

  // Temukan elemen terakhir dari bulan target
  const targetMonthData = navData.find((element) => {
    const navDate = new Date(element.attributes.navDate);
    const navYear = navDate.getFullYear();
    const navMonth = navDate.getMonth() + 1;

    return navYear === targetYear && navMonth === targetMonth;
  });

  // Jika data NAV dari bulan target ditemukan
  if (targetMonthData) {
    console.log("🚀 ~ identifyMonthAndDate ~ targetMonthData:", targetMonthData.attributes.navUnit, targetMonthData.attributes.navDate);
    return targetMonthData.attributes.navUnit;
  } else {
    console.log(`Tidak ada data NAV dari ${monthsBefore} bulan sebelumnya`);
    return null;
  }
};


export const identifyYearAndMonth = async (navData, targetYear, targetMonth) => {
  await waitData(navData);

  // Temukan elemen terakhir dari bulan target dalam tahun target
  const targetMonthData = navData.find((element) => {
    const navDate = new Date(element.attributes.navDate);
    const navYear = navDate.getFullYear();
    const navMonth = navDate.getMonth() + 1;

    return navYear === targetYear && navMonth === targetMonth;
  });

  // Jika data NAV dari bulan target ditemukan
  if (targetMonthData) {
    console.log("🚀 ~ identifyYearAndMonth ~ targetMonthData:", targetMonthData.attributes.navUnit, targetMonthData.attributes.navDate);
    return targetMonthData.attributes.navUnit;
  } else {
    console.log(`Tidak ada data NAV dari ${targetMonth} bulan tahun ${targetYear}`);
    return null;
  }
};



export const getNavAtStartOfCurrentYear = async (navData) => {
  await waitData(navData);

  // Temukan tahun terakhir yang tersedia dalam data NAV
  const lastAvailableYear = new Date(navData[0].attributes.navDate).getFullYear();

  // Cari NAV di bulan Januari dari tahun terakhir yang tersedia
  const januaryNav = await identifyYearAndMonth(navData, lastAvailableYear, 1);

  if (januaryNav) {
    console.log(`NAV di awal tahun ${lastAvailableYear} adalah ${januaryNav}`);
    return januaryNav;
  } else {
    console.log(`Tidak ada data NAV di bulan Januari tahun ${lastAvailableYear}`);
    return null;
  }
};




// export const getNavAtStartOfYear = async (navData, yearsBefore) => {
//   await waitData(navData);

//   // Temukan tahun pertama yang tersedia dalam data NAV
//   const firstAvailableYear = new Date(navData[navData.length - 1].attributes.navDate).getFullYear();
//   const currentYear = new Date(navData[0].attributes.navDate).getFullYear();
//   const targetYear = currentYear - yearsBefore;

//   if (targetYear < firstAvailableYear) {
//     console.log(`Data NAV tidak tersedia untuk tahun ${targetYear}`);
//     return null;
//   }

//   // Tetapkan target tanggal menjadi 1 Januari dari tahun target
//   const targetDate = new Date(`${targetYear}-01-01`);

//   // Temukan elemen NAV yang paling dekat dengan target tanggal
//   let closestNavData = null;
//   let minDiff = Infinity;

//   for (const element of navData) {
//     const navDate = new Date(element.attributes.navDate);
//     const diff = Math.abs(navDate - targetDate);

//     if (navDate.getFullYear() === targetYear && diff < minDiff) {
//       closestNavData = element;
//       minDiff = diff;
//     }
//   }

//   // Jika data NAV yang paling dekat ditemukan
//   if (closestNavData) {
//     console.log("🚀 ~ getNavAtStartOfYear ~ closestNavData:", closestNavData.attributes.navUnit, closestNavData.attributes.navDate);
//     return closestNavData.attributes.navUnit;
//   } else {
//     console.log(`Tidak ada data NAV di awal tahun ${targetYear}`);
//     return null;
//   }
// };


// yang benar
export const getLastNavForLastYear = (array) => {
  // Helper function to sort the array by navDate in descending order
  const sortArray = (arr) => {
    return arr.sort((a, b) => new Date(b.attributes.navDate) - new Date(a.attributes.navDate));
  };

  const sortedArray = sortArray(array);
  const currentYear = new Date().getFullYear();

  const targetMonth = 11; // December
  const latestDate = sortedArray.length > 0 ? new Date(sortedArray[0].attributes.navDate) : null;
  const latestYear = latestDate ? latestDate.getFullYear() : currentYear;
  let targetYear = latestYear;

  if (latestYear === currentYear) {
    targetYear = currentYear - 1;
  }else{
    targetYear--;
  }

  // Initialize variables to store the latest navUnit value
  let lastNavValue = null;
  let lastNavDate = null;

  // Loop through the sorted array to find the latest NAV in December of the target year
  for (let i = 0; i < sortedArray.length; i++) {
    const navDate = new Date(sortedArray[i].attributes.navDate);
    if (navDate.getFullYear() === targetYear && navDate.getMonth() === targetMonth) {
      if (!lastNavDate || navDate > lastNavDate) {
        lastNavValue = sortedArray[i].attributes.navUnit;
        lastNavDate = navDate;
        console.log("🚀 ~ getLastNavForLastYear ~ lastNavDate:", lastNavDate);
      }
    }
  }

  // If no NAV value was found for December, check for the latest NAV value of the previous year
  if (!lastNavValue && latestDate && latestYear && latestYear !== currentYear) {
    console.log("No NAV value found for December. Checking for latest NAV value of the target year.");
    
    // Re-sort the array to make sure it's in descending order
    const sortedArray2 = sortArray(array);
    const latestDate2 = new Date(sortedArray2[0].attributes.navDate);
    const targetYear2 = latestDate2.getFullYear() - 1;

    for (let i = 0; i < sortedArray.length; i++) {
      const navDate = new Date(sortedArray[i].attributes.navDate);
      if (navDate.getFullYear() === targetYear2 && navDate.getMonth() === targetMonth) {
        if (!lastNavDate || navDate > lastNavDate) {
          lastNavValue = sortedArray[i].attributes.navUnit;
          lastNavDate = navDate;
          console.log("🚀 ~ getLastNavForLastYear ~ lastNavDate 2:", lastNavDate);
        }
      }
    }
  }

  if (!lastNavValue) {
    console.error("No NAV value found for the target year.");
  }

  return lastNavValue;
};



export const getLastNavForLatestMonth = (array) => {
  // Sort the array by date
  const sortedArray = sortArray(array);

  // Initialize a variable to store the latest navUnit value
  let lastNavValue = null;
  let lastNavDate = null;

  // Loop through the sorted array to find the latest NAV
  for (let i = 0; i < sortedArray.length; i++) {
    const navDate = new Date(sortedArray[i].attributes.navDate);    

    // Update the lastNavValue and lastNavDate if the current navDate is later
    if (!lastNavDate || navDate > lastNavDate) {
      lastNavValue = sortedArray[i].attributes.navUnit;
      lastNavDate = navDate;
    }    
  }

  // Return the navUnit value for the latest date available
  return lastNavValue;
};


// Fungsi untuk mendapatkan nilai NAV terakhir satu tahun yang lalu
export const getLastNavForOneYear = (array) => {
  // Sort the array by date in reverse order
  const sortedArray = sortArrayMonthReverse(array);

  // Get the current date
  const currentDate = new Date();

  // Calculate the date one year ago from the current date
  const oneYearAgoDate = new Date(
    currentDate.getFullYear() - 1,
    currentDate.getMonth(),
    currentDate.getDate()
  );

  // Initialize a variable to store the last navUnit value for one year ago
  let lastNavValue = null;

  // Loop through each item in the sorted array
  for (let i = 0; i < sortedArray.length; i++) {
    const navDate = new Date(sortedArray[i].attributes.navDate);    

    // Check if the navDate is the same as one year ago
    if (navDate.toDateString() === oneYearAgoDate.toDateString()) {
      // Update the lastNavValue with the current navUnit value
      lastNavValue = sortedArray[i].attributes.navUnit;            
      break;
    }
  }

  // Return the last navUnit value for one year ago
  return lastNavValue;
};

// Fungsi untuk mendapatkan nilai NAV terakhir tiga tahun yang lalu
export const getLastNavForThreeYears = (array) => {
  // Sort the array by date in reverse order
  const sortedArray = sortArrayMonthReverse(array);

  // Get the current date
  const currentDate = new Date();  

  // Calculate the date three years ago from the current date
  const threeYearsAgoDate = new Date(
    currentDate.getFullYear() - 3,
    currentDate.getMonth(),
    currentDate.getDate()
  );  

  // Initialize a variable to store the last navUnit value for three years ago
  let lastNavValue = null;

  // Loop through each item in the sorted array
  for (let i = 0; i < sortedArray.length; i++) {
    const navDate = new Date(sortedArray[i].attributes.navDate);    

    // Check if the navDate is the same as three years ago
    if (navDate.toDateString() === threeYearsAgoDate.toDateString()) {
      // Update the lastNavValue with the current navUnit value
      lastNavValue = sortedArray[i].attributes.navUnit;      
      break;
    }
  }

  // Return the last navUnit value for three years ago
  return lastNavValue;
};

// Fungsi untuk mendapatkan nilai NAV terakhir lima tahun yang lalu
export const getLastNavForFiveYears = (array) => {
  // Sort the array by date in reverse order
  const sortedArray = sortArrayMonthReverse(array);

  // Get the current date
  const currentDate = new Date();  

  // Calculate the date five years ago from the current date
  const fiveYearsAgoDate = new Date(
    currentDate.getFullYear() - 5,
    currentDate.getMonth(),
    currentDate.getDate()
  );  

  // Initialize a variable to store the last navUnit value for five years ago
  let lastNavValue = null;

  // Loop through each item in the sorted array
  for (let i = 0; i < sortedArray.length; i++) {
    const navDate = new Date(sortedArray[i].attributes.navDate);  

    // Check if the navDate is the same as five years ago
    if (navDate.toDateString() === fiveYearsAgoDate.toDateString()) {
      // Update the lastNavValue with the current navUnit value
      lastNavValue = sortedArray[i].attributes.navUnit;      
      break;
    }
  }

  // Return the last navUnit value for five years ago
  return lastNavValue;
};


