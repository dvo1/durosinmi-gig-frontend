const CardBalanceSkeleton = () => {
  return (
    <div className="h-full flex flex-col animate-pulse">
      <div className="bg-white rounded-2xl p-6">
        <div className="flex items-center justify-center">
          <div
            style={{
              position: "relative",
              width: "270px",
              height: "400px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                position: "absolute",
                width: "300px",
                height: "230px",
                backgroundColor: "#E5E7EB",
                borderRadius: "20px",
                transform: "rotate(110deg)",
                top: "40%",
                left: "56%",
                marginLeft: "-150px",
                marginTop: "-115px",
              }}
            />

            <div
              style={{
                position: "absolute",
                width: "270px",
                height: "400px",
                backgroundColor: "#D1D5DB",
                borderRadius: "20px",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
              }}
            >
              <div className="absolute top-44 left-5">
                <div className="mb-4">
                  <div className="h-3 w-20 bg-gray-400 rounded mb-2" />
                  <div className="h-6 w-48 bg-gray-400 rounded" />
                </div>
                <div className="h-6 w-36 bg-gray-400 rounded" />
                <div className="mt-4">
                  <div className="h-3 w-16 bg-gray-400 rounded mb-2" />
                  <div className="h-4 w-12 bg-gray-400 rounded" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <section className="mt-4">
          <div className="h-3 w-20 bg-gray-200 rounded mb-2" />
          <div className="flex items-center justify-between">
            <div className="h-7 w-32 bg-gray-200 rounded" />
            <div className="flex gap-2">
              <div className="h-8 w-8 bg-gray-200 rounded-full" />
              <div className="h-8 w-8 bg-gray-200 rounded-full" />
            </div>
          </div>
        </section>
      </div>

      <div className="bg-white rounded-2xl p-6 mt-4 flex-1">
        <div className="flex items-center justify-between">
          <div className="h-3 w-24 bg-gray-200 rounded" />
          <div className="h-7 w-20 bg-gray-200 rounded-full" />
        </div>
        <div className="flex items-center justify-between mt-3">
          <div className="h-7 w-28 bg-gray-200 rounded" />
          <div className="h-7 w-7 bg-gray-200 rounded" />
        </div>
      </div>
    </div>
  );
};

export default CardBalanceSkeleton;
