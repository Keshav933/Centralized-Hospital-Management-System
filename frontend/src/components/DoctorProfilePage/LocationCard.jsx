const LocationCard = () => {
  return (
    <div className="bg-surface-container-lowest p-8 rounded-[2rem] border-2 border-outline/20 shadow-xl">

      <h2 className="text-2xl font-bold mb-6">Clinic Location</h2>

      <p className="mb-4">
        DECCAN ENT Clinic, Hyderabad
      </p>

      <img
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuC2eVaCdZcgdEk5vwB5-xSFb5ilDgdm3shZYf4NaiNMlnZ-LZpD9wMp40wYugt1_c72_A7tHqMGC2yO2m0nT9LqgyYi7GOaWqc-h2dJs9kS7Jgn2VQsWSw0nwa08zQwoqmYb1sAbIneTbxLMPQPPgpqqmXxwlcQuRfRerAAbC_YbRqEBIefTmDd6aORSRSRF7Hi2Cq9wRUc4K_RcWjwZiClZeM1rANFpxtE7oQ3vPqGvUN66lqdm7phpSxhTFbPIv6YKZY3_y1TDQ4-"
        className="w-full h-48 object-cover rounded-xl"
        alt="map"
      />

    </div>
  );
};

export default LocationCard;