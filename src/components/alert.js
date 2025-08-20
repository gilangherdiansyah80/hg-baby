const Alert = ({ message }) => {
  return (
    <main className="flex p-3 rounded-xl w-1/5 h-30 flex-col items-center justify-center bg-[#BA487F]">
      <h1 className="text-white">{message}</h1>
    </main>
  );
};

export default Alert;
