export const getLatLngByAddress = async (address: string) => {
  if (!window.kakao?.maps?.services) {
    throw new Error('Kakao map services not loaded');
  }

  const geocoder = new window.kakao.maps.services.Geocoder();

  return await new Promise<{ lat: number; lng: number }>((resolve, reject) => {
    geocoder.addressSearch(address, (result, status) => {
      if (status === window.kakao.maps.services.Status.OK) {
        const { y, x } = result[0];
        resolve({ lat: Number(y), lng: Number(x) });
      } else {
        reject(status);
      }
    });
  });
};
