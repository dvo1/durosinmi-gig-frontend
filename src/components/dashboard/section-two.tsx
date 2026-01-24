import abstracts from '../../assets/images/abstracts.png'

const SectionTwo = () => {
  return (
    <div className="bg-white rounded-2xl p-6 h-full flex items-center justify-center">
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
            backgroundColor: "#F6DDCB",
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
            backgroundColor: "#1D1F2C",
            borderRadius: "20px",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            overflow: "hidden",
          }}
        >
          <img
            src={abstracts}
            alt=""
            style={{
              position: "absolute",
              top: 0,
              right: 0,
            }}
          />
        </div>
      </div>
    </div>
  )
}

export default SectionTwo