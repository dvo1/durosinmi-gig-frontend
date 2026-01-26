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
            <div className="h-20 ml-[3px] border-l-2 border-dotted border-gray-600" />
          )}
        </div>
      ))}
    </div>
  );
};

export default BoardSteps;
