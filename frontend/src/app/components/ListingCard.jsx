export default function ListingCard({item}) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-4 flex flex-col items-center">
      {/* Image */}
      <div className="w-full h-32 flex items-center justify-center bg-cyan-100 rounded-lg mb-4">
        <img
          src={item.image || '/guitar.png'}
          alt={item.title}
          className="h-28 object-contain"
        />
      </div>

      <div className="flex items-center justify-between w-full">
        {/* Text: force left align */}
        <div className="flex flex-col text-left">
          <h2 className="font-semibold text-base leading-tight">
            {item.title}
          </h2>
          <p className="text-gray-600 text-sm">
            {item.user.firstname} {item.user.lastname}
          </p>
        </div>

        {/* Button */}
        <button className="px-6 py-2 rounded-full bg-green-200 hover:bg-green-300 border border-black font-medium">
          Swap
        </button>
      </div>
    </div>
  );
}
