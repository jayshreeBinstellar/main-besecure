import { 
  MONTH_NAMES, 
  MONTHS_SHORT, 
  ONLY_NUMBER_REGEX, 
  AUTH_COOKIES,
  OptionType 
} from "./Constants/constants";
import { encryptData, decryptData } from "./crypto";
// Removed decryptData, encryptData imports for now if not used elsewhere in this file

/**
 * Retrieves the value of a specified cookie, parsing JSON if applicable.
 */
export function getCookie(name: string): any {
  const nameEQ = name + "=";
  const ca = document.cookie.split(";");
  for (let i = 0; i < ca.length; i++) {
    const c = ca[i].trim();
    if (c.indexOf(nameEQ) === 0) {
      const value = c.substring(nameEQ.length, c.length);
      try {
        return JSON.parse(value);
      } catch {
        return value;
      }
    }
  }
  return null;
}

/**
 * Sets a cookie with the specified name and value.
 */
export function setCookie(name: string, value: any, days: number) {
  const date = new Date();
  date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
  const expires = `expires=${date.toUTCString()}`;
  const stringValue = typeof value === 'object' ? JSON.stringify(value) : String(value);
  document.cookie = `${name}=${stringValue}; ${expires}; path=/`;
}

/**
 * Deletes a specified cookie.
 */
export function deleteCookie(name: string) {
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
}

/**
 * Standardized logout redirection.
 */
export function redirectToLogin() {
  deleteCookie(AUTH_COOKIES.AUTH_TOKEN);
  const basePath = (import.meta as any).env?.VITE_APP_BASE_PATH || '/';
  const redirect = window.location.origin + (basePath.endsWith('/') ? basePath : basePath + '/') + 'login';
  window.location.replace(redirect);
}

/**
 * Encrypts and stores a value in localStorage.
 * @param {string} key - The key to store the value under.
 * @param {any} data - The value to store. This will be JSON serialized before encryption.
 * @returns {void} - This function does not return a value.
 */
export function setLocalStorageData(key: string, data: any): void {
  try {
    const encryptedData = encryptData(JSON.stringify(data));
    localStorage.setItem(key, encryptedData);
  } catch (error) {
    console.error("Encryption failed", error);
  }
}

/**
 * Retrieves a value from localStorage by key, decrypting it first if it was encrypted.
 * @param {string} key - The key to retrieve the value under.
 * @returns {any} - The decrypted value if found, otherwise `null`.
 */
export function getLocalStorageData(key: string): any {
  try {
    const encryptedData = localStorage.getItem(key);
    if (!encryptedData) {
      return null;
    }
    return JSON.parse(decryptData(encryptedData));
  } catch (error) {
    console.error("Decryption failed", error);
    return null;
  }
}
/**
 * Removes a specified key from localStorage.
 * @param {string} key - The key to remove
 * @returns {void}
 */

export function removeLocalStorageData(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error("Failed to remove item", error);
  }
}

/**
 * Retrieves the screen width of the current device.
 * @returns {number} The screen width of the current device.
 */
export function getScreenWidth() {
  return (
    window.innerWidth || document.documentElement.clientWidth || screen.width
  );
}

/**
 * Handles the value to be set trimmed having no space entered first.
 * @param event The event is the change event value for the input elements.
 */
export const trimValue = (
  e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
) => {
  const value = e.target.value.trimStart(); // Remove leading spaces

  if (value === "") {
    e.target.value = "";
    return;
  } else {
    return value.replace(/\s+/g, " ");
  }
};

/**
 * Function to format the date in the format of dd MMM yyyy
 * @param date - The date to format
 * @returns The formatted date
 */
export function formatDateWithMonth(date: string) {
  if (!date) {
    return "-";
  }

  const formattedDate = new Date(date);
  if (isNaN(formattedDate.getTime())) {
    return "-"; // invalid date string
  }

  const day = formattedDate.getUTCDate();
  const month = MONTH_NAMES[formattedDate.getUTCMonth()];
  const year = formattedDate.getUTCFullYear();

  return `${day} ${month}, ${year}`;
}

export function formatDashedDate(input: string) {
    // Check if input is in "dd-mm-yyyy" format (e.g., 02-12-2025)
    const isDayFirst = input.split("-")[0].length === 2;
    
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    let day, month, year;

    if (isDayFirst) {
        // Format: dd-mm-yyyy
        [day, month, year] = input.split("-");
    } else {
        // Format: yyyy-mm-dd
        [year, month, day] = input.split("-");
    }

    const formatted = `${day} ${months[Number(month) - 1]} ${year}`;
    return formatted;
}



type Filter = {
  value: string | number | null;
  matchMode: string;
};

type FilteredValue = {
  column: string;
  type: string;
  value: string | number;
  operator: string;
};

type ColumnConfig = {
  field: string;
  dataType?: string;
};
export function getFilteredValues(
  filter: Record<string, Filter>,
  columnConfig: ColumnConfig[]
): FilteredValue[] {
  const newFilters: FilteredValue[] = [];

  for (const key in filter) {
    const filterEntry = filter[key];

    if (filterEntry.value !== null) {
      const column = columnConfig.find((col) => col.field === key);

      // Default to 'text' if dataType is not defined
      const type = column?.dataType || "text";

      newFilters.push({
        column: key,
        type: type,
        value: filterEntry.value,
        operator: filterEntry.matchMode,
      });
    }
  }

  return newFilters;
}

export const downloadFile = async (fileUrl: string, fileName: string) => {
  try {
    const response = await fetch(fileUrl, {
      method: "GET",
      mode: "cors",
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch file: ${response.statusText}`);
    }

    // Get the content type from the response headers
    const contentType = response.headers.get("Content-Type");

    // Determine the file extension based on content type
    let extension = "";
    if (contentType) {
      if (contentType.includes("application/pdf")) {
        extension = ".pdf";
      } else if (contentType.includes("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")) {
        extension = ".xlsx";
      }
    }

    // If no content type, default to PDF (you can add more checks here)
    if (!extension) {
      extension = ".pdf"; // Default to .pdf if unknown
    }

    // Check if the fileName already has the correct extension
    const currentExtension = fileName.split(".").pop();
    if (currentExtension !== extension.replace(".", "")) {
      // If the fileName does not already have the correct extension, add it
      if (fileName.includes(".")) {
        fileName = fileName.replace(/\.[^/.]+$/, extension);  // Replace the extension
      } else {
        fileName += extension; // Add the extension if not present
      }
    }

    // Fetch the file as an ArrayBuffer (binary data)
    const arrayBuffer = await response.arrayBuffer();
    const blob = new Blob([arrayBuffer], { type: contentType! });

    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = fileName;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => window.URL.revokeObjectURL(url), 200);
  } catch (error) {
    console.error("Error downloading file:", error);
  }
};


// Helper functions for duration calculations
export const durationToSeconds = (duration: string): number => {
  const [m, s] = duration.split(":").map(Number);
  return m * 60 + s;
};

export const secondsToHHMM = (totalSeconds: number): string => {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return hours > 0
    ? `${hours}:${minutes.toString().padStart(2, "0")}`
    : `${minutes}:${seconds.toString().padStart(2, "0")}`;
};

export const formatTime = (totalSeconds: number): string => {
  const hours = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;

  const pad = (num: number) => String(num).padStart(2, "0");

  return `${pad(hours)}:${pad(mins)}:${pad(secs)}`;
};

/**
 * Will pick the error field input from the ID or the name and scroll to specific element
 */
export const formInputErrorScroll = (field: string, id?: boolean) => {
  const inputElement = id
    ? `#${field.replace(/\./g, "\\.")}`
    : `[name=${field}]`;
  const element = document.querySelector(inputElement);
  setTimeout(() => {
    element?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }, 100);
};

export const fetchPermissionData = (
  permissionData: any[],
  permissionType: string
) => {
  return permissionData?.find((item) => item.value === permissionType) ?? null;
};
/**
 * Extracts the day (DD) from a date string using JavaScript Date object.
 * @param {string} dateString - A date in "YYYY-MM-DD" format.
 * @returns {string} - Day part of the date as a two-digit string.
 */
export function getDayFromDate(dateString: string) {
  // Split by '-' and return the day part
  return dateString.split("-")[2];
}

export function formatDate(inputDate: Date | null): string {
  if (!inputDate) return "";
  const date = new Date(inputDate);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0"); // Months are 0-indexed
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function getDayDetails(dateString: string) {
  const date = new Date(dateString + "T00:00:00");

  const day = date.getDate();
  // Format the date as "DD MMM YYYY" (e.g., "14 Sep 2025")
  const month = MONTHS_SHORT[date.getMonth()];
  const year = date.getFullYear();
  const shortDayName = date.toLocaleDateString("en-US", { weekday: "short" }); // "Sun"
  return { day, shortDayName, formattedDate: `${day} ${month} ${year}` };
}
// Example:
const result = getDayDetails("2025-09-14");
// Output: { day: 14, shortDayName: "Sun", formattedDate: "14 sep 2025" }

/**
 * Utility function to get title (Placeholder for now)
 */
export const getRouteTitle = (pathname: string): string => {
  return "Tenant Portal";
};

export const formatShortDate = (date: Date) => {
  const day = String(date.getDate()).padStart(2, "0");
  const month = MONTHS_SHORT[date.getMonth()];
  const year = date.getFullYear();
  return `${day} ${month} ${year}`;
};

export const timeRange = (startTime: string, endTime: string) => {
  // Function to format time
  const formatTime = (time: string) => {
    const date = new Date(time);
    let hours: string | number = date.getHours();
    let minutes: string | number = date.getMinutes();
    // Ensure two-digit formatting
    hours = hours < 10 ? `0${hours}` : hours;
    minutes = minutes < 10 ? `0${minutes}` : minutes;
    return `${hours}:${minutes}`;
  };

  // Format the start and end times
  const startFormatted = formatTime(startTime);
  const endFormatted = formatTime(endTime);

  return `${startFormatted} - ${endFormatted}`;
};

export const formatDateYYMMDD = (inputDate: string) => {
  const date = new Date(inputDate);

  // Set time to 00:00:00 local time to avoid unwanted shifts
  date.setHours(0, 0, 0, 0);

  // Convert to ISO string and get only the date part
  const formattedDate = date.toISOString().split("T")[0];

  return formattedDate;
};

export const getHoursList = () => {
  const array = [];

  for (let i = 0; i < 24; i++) {
    array.push({ label: i, value: i });
  }
  return array;
};

export const getMinutesList = () => {
  const array = [];
  for (let i = 0; i < 60; i += 5) {
    array.push({ label: i, value: i });
  }
  return array;
};

export const getRetryCountList = () => {
  const array = [];

  for (let i = 1; i <= 10; i++) {
    array.push({ label: i, value: i });
  }
  return array;
};

export function formatDateTime(
  input: string,
  includeTime: boolean = true
): string {
  let date: Date;
  // Parse the input string into a Date object
  if (/^\d{4}-\d{2}-\d{2}$/.test(input)) {
    const [year, month, day] = input.split("-").map(Number);
    date = new Date(year, month - 1, day); // LOCAL date
  } else {
    date = new Date(input); // ISO with timezone
  }

  // Define options for formatting the date
  const dateOptions: Intl.DateTimeFormatOptions = {
    day: "2-digit",
    month: "short", // This will give you the 3-letter month abbreviation
    year: "numeric",
  };

  // Define options for formatting the time (only if `includeTime` is true)
  const timeOptions: Intl.DateTimeFormatOptions = {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false, // 24-hour format
  };

  // Combine both date and time options if time is needed
  const options = includeTime
    ? { ...dateOptions, ...timeOptions }
    : dateOptions;

  // Format the date-time
  const formattedDate = date.toLocaleString("en-GB", options);

  return formattedDate;
}
// Output: "29 Oct 2025 00:00:00"    Input: "2025-10-29T00:00:00.000Z"

export function findOptionByValue(
  options: OptionType[],
  value: string
): OptionType | null {
  const found = options.find((option) => option.value === value);
  return found || null;
}
// Calculate percentage of a value against the total
export const calculatePercentage = (part: number, total: number) => {
  if (total === 0) return "0";
  return ((part / total) * 100).toFixed(2);
};

/**
 * Converts time from "HH:mm:ss" to "HH:mm" format.
 * @example
 * convertHHMM("07:55:56") ➜ "07:55"
 */
export const convertHHMM = (timeString: string): string => {
  if (!timeString) return "00:00";
  const parts = timeString.split(":");
  if (parts.length < 2) return timeString; // fallback for unexpected formats
  return `${parts[0]}:${parts[1]}`;
};

export function secondsToMinutesSeconds(totalSeconds: number) {
  if (!totalSeconds || isNaN(totalSeconds)) return "00:00";

  const minutes = Math.floor(totalSeconds / 60);
  const seconds = Math.floor(totalSeconds % 60);

  // padStart ensures 2-digit format
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export const secondsToHHMMSS = (totalSeconds: number): string => {
  if (!totalSeconds || totalSeconds < 0) return "00:00:00";

  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = Math.floor(totalSeconds % 60);

  const pad = (n: number) => String(n).padStart(2, "0");

  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
};


export const timeTransform = (date: string | null) => {
  if (date) {
    const options: Intl.DateTimeFormatOptions = {
      timeZone: "UTC",
      hour12: false, // 24-hour format
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    };

    const formattedDate = new Date(date).toLocaleString("en-IN", options);
    const [timePart] = formattedDate.split(', ');
    const [hour, minute, second] = timePart.split(':');
    // Return only the time part (after the comma)
    return `${hour}:${minute}:${second}`;
  } else {
    return "-";
  }
};

export const timeTransformIST = (date: string | null) => {
  if (date) {
    const options: Intl.DateTimeFormatOptions = {
      hour12: false, // 24-hour format
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    };

    const formattedDate = new Date(date).toLocaleString("en-IN", options);
    const [timePart] = formattedDate.split(', ');
    const [hour, minute, second] = timePart.split(':');
    // Return only the time part (after the comma)
    return `${hour}:${minute}:${second}`;
  } else {
    return "-";
  }
};

export const base64ToBlob = (base64: string) => {
    if (!base64) throw new Error("Invalid base64: null or empty");

    const arr = base64.split(",");
    const mime = arr[0].match(/:(.*?);/)![1];
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);

    while (n--) u8arr[n] = bstr.charCodeAt(n);

    return new Blob([u8arr], { type: mime });
  };

  
export const dateTransform = (date: string | null) => {
  if (date) {
    const options: Intl.DateTimeFormatOptions = {
      hour12: false, // 24-hour format
      year: "numeric",
      month: "short", // Abbreviated month name (e.g., Dec)
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    };

    const formattedDate = new Date(date).toLocaleString("en-IN", options);
    
    // Formatting to match the required format: '17 Dec, 2025, 00:25:20'
    const [datePart, timePart] = formattedDate.split(', ');
    const [day] = datePart.split('/');
    const [hour, minute, second] = timePart.split(':');

    return `${day}, ${hour}:${minute}:${second}`;
  } else {
    return "-";
  }
};

/**
 * Normalizes a timezone string to its modern IANA canonical name.
 * Handles legacy aliases, deprecated links, and shorthand notation.
 */
export function normalizeTimezone(tz:string) {
  const zoneMap:any = {
    // Standard Aliases
    "Asia/Calcutta": "Asia/Kolkata",
    "Asia/Katmandu": "Asia/Kathmandu",
    "Asia/Saigon": "Asia/Ho_Chi_Minh",
    "Asia/Thimbu": "Asia/Thimphu",
    "Asia/Ulan_Bator": "Asia/Ulaanbaatar",
    "Hongkong": "Asia/Hong_Kong",
    "Singapore": "Asia/Singapore",
    
    // US & Americas Legacy
    "US/Eastern": "America/New_York",
    "US/Central": "America/Chicago",
    "US/Mountain": "America/Denver",
    "US/Pacific": "America/Los_Angeles",
    "US/Alaska": "America/Anchorage",
    "US/Aleutian": "America/Adak",
    "US/Hawaii": "Pacific/Honolulu",
    "US/Arizona": "America/Phoenix",
    "Brazil/East": "America/Sao_Paulo",
    "Brazil/West": "America/Manaus",
    "Canada/Eastern": "America/Toronto",
    "Canada/Pacific": "America/Vancouver",

    // Europe & Africa Updates
    "Europe/Kiev": "Europe/Kyiv",
    "Europe/Uzhgorod": "Europe/Kyiv",
    "Europe/Zaporozhye": "Europe/Kyiv",
    "Africa/Asmera": "Africa/Asmara",
    "Turkey": "Europe/Istanbul",
    "GB": "Europe/London",
    "Eire": "Europe/Dublin",
    
    // Australia & Pacific
    "NZ": "Pacific/Auckland",
    "Australia/ACT": "Australia/Sydney",
    "Australia/NSW": "Australia/Sydney",
    "Australia/Queensland": "Australia/Brisbane",
    "Australia/West": "Australia/Perth",
    "Pacific/Samoa": "Pacific/Pago_Pago",

    // System & UTC Aliases
    "GMT": "Etc/UTC",
    "Zulu": "Etc/UTC",
    "UCT": "Etc/UTC",
    "Universal": "Etc/UTC",
    "UTC": "Etc/UTC"
  };

  // Clean the string (removes trailing ' edit' if present)
  const cleanTz = tz.replace(/\sedit$/, '');

  return zoneMap[cleanTz] || cleanTz;
}

export const numberFieldKeyPressValidation = (e: React.KeyboardEvent<HTMLInputElement>) => {
  const invalidKeys = ["e", "+", "-", "*", "/", "ArrowUp", "ArrowDown"];

  // Check if Firefox
  const isFirefox = navigator.userAgent.toLowerCase().includes('firefox');

  const controlKeys = [
    "Backspace", "Delete", "Tab", "Escape", "Enter",
    "Home", "End", "ArrowLeft", "ArrowRight"
  ];

  if (controlKeys.includes(e.key)) {
    return;
  }

  // For Firefox, be more restrictive
  if (isFirefox) {
    if (e.key === '.') {
      if ((e.target as HTMLInputElement).value.includes('.')) {
        e.preventDefault(); // Already has a dot, block additional ones
      }
    } else if (!ONLY_NUMBER_REGEX.test(e.key)) {
      e.preventDefault();
    }
  } else {
    if (e.key === '.') {
      if ((e.target as HTMLInputElement).value.includes('.')) {
        e.preventDefault(); // Already has a dot, block additional ones
      }
    } else if ((/^[a-zA-Z]$/).test(e.key)) {
      e.preventDefault(); // Block anything that's not alphanumeric or dot
    }
  }

  if (invalidKeys.includes(e.key)) {
    e.preventDefault();
  }
};