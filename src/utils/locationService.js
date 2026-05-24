/**
 * Detects the user's country code using browser Geolocation and a free reverse geocoding service.
 * Falls back to manual country selection if access is denied or fails.
 */
export async function detectLocation() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("GEOLOCATION_NOT_SUPPORTED"));
      return;
    }

    const options = {
      enableHighAccuracy: false,
      timeout: 6000,
      maximumAge: 10000
    };

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          // Use keyless, high-reliability reverse geocoding API from BigDataCloud
          const response = await fetch(
            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
          );
          
          if (!response.ok) {
            throw new Error("REVERSE_GEOCODE_FAILED");
          }

          const data = await response.json();
          const countryCode = data.countryCode; // e.g., "IN", "US", "GB"
          const countryName = data.countryName;

          const mappedCountry = mapCountryCode(countryCode);
          resolve({
            countryCode,
            countryName,
            mappedCountry
          });
        } catch (err) {
          console.error("Reverse geocoding error, falling back:", err);
          // Try a quick IP lookup fallback before rejecting
          try {
            const ipResponse = await fetch("https://ipapi.co/json/");
            const ipData = await ipResponse.json();
            if (ipData.country_code) {
              resolve({
                countryCode: ipData.country_code,
                countryName: ipData.country_name,
                mappedCountry: mapCountryCode(ipData.country_code)
              });
              return;
            }
          } catch (ipErr) {
            console.error("IP fallback failed too:", ipErr);
          }
          reject(new Error("NETWORK_ERROR"));
        }
      },
      (error) => {
        console.warn("Geolocation denied or failed code:", error.code);
        if (error.code === error.PERMISSION_DENIED) {
          reject(new Error("PERMISSION_DENIED"));
        } else if (error.code === error.TIMEOUT) {
          reject(new Error("TIMEOUT"));
        } else {
          reject(new Error("POSITION_UNAVAILABLE"));
        }
      },
      options
    );
  });
}

/**
 * Maps standard ISO-3166-1 alpha-2 country codes to our supported list keys.
 */
function mapCountryCode(code) {
  if (!code) return "Global";
  const upperCode = code.toUpperCase();
  switch (upperCode) {
    case "IN":
      return "India";
    case "US":
      return "USA";
    case "GB":
    case "UK":
      return "UK";
    default:
      return "Global";
  }
}
