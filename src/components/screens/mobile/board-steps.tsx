const steps = [
  "Book a flight",
  "Search for flights",
  "Select flights",
  "Make Payment",
];

const BoardSteps = () => {
  return (
    <div className="flex flex-col">
      {steps.map((step, index) => (
        <div key={step}>
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-white rounded-full" />
            <span className="text-white text-sm">{step}</span>
          </div>
          {index < steps.length - 1 && (
            <div className="w-px h-16 bg-gray-600 ml-[3px]" />
          )}
        </div>
      ))}
    </div>
  );
};

export default BoardSteps;
