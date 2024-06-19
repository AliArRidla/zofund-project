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
    // console.log("navDate:", navDate);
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



// Fungsi untuk mendapatkan nilai NAV terakhir untuk tiga bulan yang lalu
// Fungsi untuk mendapatkan nilai NAV terakhir pada akhir tiga bulan sebelumnya
export const getLastNavForThreeMonths = (array) => {
  // Sort the array by date in reverse order
  const sortedArray = sortArrayMonth(array);

  // Get the current date
  const currentDate = new Date();

  // Calculate the end date for the period based on three months ago
  const endDate = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() - 2,
    0
  );
  console.log("End Date for last three months:", endDate);

  // Initialize a variable to store the last navUnit value for the period
  let lastNavValue = null;

  // Initialize a variable to store the closest nav date
  let closestNavDate = null;

  // Loop through each item in the sorted array
  for (let i = 0; i < sortedArray.length; i++) {
    const navDate = new Date(sortedArray[i].attributes.navDate);
    console.log("Checking navDate:", navDate);

    // Check if the navDate is the end date of the previous month
    if (navDate.toDateString() === endDate.toDateString()) {
      // Update the lastNavValue with the current navUnit value
      lastNavValue = sortedArray[i].attributes.navUnit;
      console.log("Exact match NAV Date:", sortedArray[i].attributes.navDate, "NAV Value:", lastNavValue);
      break;
    }

    // If no exact match is found, update the closest nav date and value if the navDate is before the endDate
    if (navDate <= endDate) {
      closestNavDate = navDate;
      lastNavValue = sortedArray[i].attributes.navUnit;
      console.log("Closest NAV Date so far:", sortedArray[i].attributes.navDate, "NAV Value:", lastNavValue);
    }
  }

  // Return the last navUnit value for the period
  return lastNavValue;
};


// Fungsi untuk mendapatkan nilai NAV terakhir untuk enam bulan yang lalu
export const getLastNavForSixMonths = (array) => {
  // Sort the array by date in reverse order
  const sortedArray = sortArrayMonth(array);

  // Get the current date
  const currentDate = new Date();

  // Calculate the end date for the period based on six months ago
  const endDate = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() - 5,
    0
  );
  console.log("End Date for last six months:", endDate);

  // Initialize a variable to store the last navUnit value for the period
  let lastNavValue = null;

  // Initialize a variable to store the closest nav date
  let closestNavDate = null;

  // Loop through each item in the sorted array
  for (let i = 0; i < sortedArray.length; i++) {
    const navDate = new Date(sortedArray[i].attributes.navDate);
    console.log("Checking navDate:", navDate);

    // Check if the navDate is the end date of the previous month
    if (navDate.toDateString() === endDate.toDateString()) {
      // Update the lastNavValue with the current navUnit value
      lastNavValue = sortedArray[i].attributes.navUnit;
      console.log("Exact match NAV Date:", sortedArray[i].attributes.navDate, "NAV Value:", lastNavValue);
      break;
    }

    // If no exact match is found, update the closest nav date and value if the navDate is before the endDate
    if (navDate <= endDate) {
      closestNavDate = navDate;
      lastNavValue = sortedArray[i].attributes.navUnit;
      console.log("Closest NAV Date so far:", sortedArray[i].attributes.navDate, "NAV Value:", lastNavValue);
    }
  }

  // Return the last navUnit value for the period
  return lastNavValue;
};



export const getLastNavForLastYear = (array) => {
  // Sort the array by date
  const sortedArray = sortArray(array);

  // Get the current year
  const currentYear = new Date().getFullYear();
  // console.log("🚀 ~ getLastNavForLastYear ~ currentYear:", currentYear)

  // Calculate the target month and year
  const targetMonth = 11; // December
  const targetYear = currentYear - 1;

  // Initialize a variable to store the latest navUnit value for December of the previous year
  let lastNavValue = null;
  let lastNavDate = null;

  // Loop through the sorted array to find the latest NAV in December of the previous year
  for (let i = 0; i < sortedArray.length; i++) {
    const navDate = new Date(sortedArray[i].attributes.navDate);

    // Print the navDate for debugging purposes
    // console.log("navDate:", navDate);

    // Check if the navDate is in December of the previous year
    if (navDate.getFullYear() === targetYear && navDate.getMonth() === targetMonth) {
      // Update the lastNavValue and lastNavDate if the current navDate is later
      if (!lastNavDate || navDate > lastNavDate) {
        // console.log("🚀 ~ getLastNavForLastYear ~ lastNavDate:", lastNavDate)
        lastNavValue = sortedArray[i].attributes.navUnit;
        lastNavDate = navDate;
      }
    }
  }

  // Return the navUnit value for the latest date in December of the previous year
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
    // console.log("🚀 ~ getLastNavForLatestMonth ~ navDate:", navDate)

    // Update the lastNavValue and lastNavDate if the current navDate is later
    if (!lastNavDate || navDate > lastNavDate) {
      lastNavValue = sortedArray[i].attributes.navUnit;
      lastNavDate = navDate;
    }
    // console.log("🚀 ~ getLastNavForLatestMonth ~ lastNavValue :", lastNavValue )
    // console.log("🚀 ~ getLastNavForLatestMonth ~ lastNavDate:", lastNavDate)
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
  console.log("Current Date:", currentDate);

  // Calculate the date one year ago from the current date
  const oneYearAgoDate = new Date(
    currentDate.getFullYear() - 1,
    currentDate.getMonth(),
    currentDate.getDate()
  );
  console.log("One year ago date:", oneYearAgoDate);

  // Initialize a variable to store the last navUnit value for one year ago
  let lastNavValue = null;

  // Loop through each item in the sorted array
  for (let i = 0; i < sortedArray.length; i++) {
    const navDate = new Date(sortedArray[i].attributes.navDate);
    console.log("Checking navDate:", navDate);

    // Check if the navDate is the same as one year ago
    if (navDate.toDateString() === oneYearAgoDate.toDateString()) {
      // Update the lastNavValue with the current navUnit value
      lastNavValue = sortedArray[i].attributes.navUnit;
      console.log("Exact match NAV Date:", sortedArray[i].attributes.navDate, "NAV Value:", lastNavValue);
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
  console.log("Current Date:", currentDate);

  // Calculate the date three years ago from the current date
  const threeYearsAgoDate = new Date(
    currentDate.getFullYear() - 3,
    currentDate.getMonth(),
    currentDate.getDate()
  );
  console.log("Three years ago date:", threeYearsAgoDate);

  // Initialize a variable to store the last navUnit value for three years ago
  let lastNavValue = null;

  // Loop through each item in the sorted array
  for (let i = 0; i < sortedArray.length; i++) {
    const navDate = new Date(sortedArray[i].attributes.navDate);
    console.log("Checking navDate:", navDate);

    // Check if the navDate is the same as three years ago
    if (navDate.toDateString() === threeYearsAgoDate.toDateString()) {
      // Update the lastNavValue with the current navUnit value
      lastNavValue = sortedArray[i].attributes.navUnit;
      console.log("Exact match NAV Date:", sortedArray[i].attributes.navDate, "NAV Value:", lastNavValue);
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
  console.log("Current Date:", currentDate);

  // Calculate the date five years ago from the current date
  const fiveYearsAgoDate = new Date(
    currentDate.getFullYear() - 5,
    currentDate.getMonth(),
    currentDate.getDate()
  );
  console.log("Five years ago date:", fiveYearsAgoDate);

  // Initialize a variable to store the last navUnit value for five years ago
  let lastNavValue = null;

  // Loop through each item in the sorted array
  for (let i = 0; i < sortedArray.length; i++) {
    const navDate = new Date(sortedArray[i].attributes.navDate);
    console.log("Checking navDate:", navDate);

    // Check if the navDate is the same as five years ago
    if (navDate.toDateString() === fiveYearsAgoDate.toDateString()) {
      // Update the lastNavValue with the current navUnit value
      lastNavValue = sortedArray[i].attributes.navUnit;
      console.log("Exact match NAV Date:", sortedArray[i].attributes.navDate, "NAV Value:", lastNavValue);
      break;
    }
  }

  // Return the last navUnit value for five years ago
  return lastNavValue;
};


